import React, { useState, useEffect, useRef } from 'react';
import { Layout, List, Avatar, Input, Button, Typography, Tag, Spin, message } from 'antd';
import { SendOutlined, UserOutlined, TeamOutlined, ReloadOutlined } from '@ant-design/icons';
import axios from 'axios';
import './ChatPage.css';

const { Sider, Content } = Layout;
const { Text, Title } = Typography;
const { TextArea } = Input;

// For POC, hardcoding the backend URL if not in .env or proxy
const API_URL = 'http://localhost:5000/api/chat';

const ChatPage = () => {
    const [channels, setChannels] = useState([]);
    const [selectedChannel, setSelectedChannel] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const [loading, setLoading] = useState(false);
    const [msgLoading, setMsgLoading] = useState(false);

    const bottomRef = useRef(null);

    useEffect(() => {
        fetchChannels();
    }, []);

    useEffect(() => {
        let interval;
        if (selectedChannel) {
            fetchHistory(selectedChannel.id);
            // Poll every 3 seconds
            interval = setInterval(() => {
                fetchHistory(selectedChannel.id, true);
            }, 3000);
        }
        return () => clearInterval(interval);
    }, [selectedChannel]);

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const fetchChannels = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_URL}/channels`);
            setChannels(res.data);
            if (res.data.length > 0 && !selectedChannel) {
                setSelectedChannel(res.data[0]);
            }
        } catch (err) {
            message.error('Failed to load channels');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchHistory = async (channelId, silent = false) => {
        if (!silent) setMsgLoading(true);
        try {
            const res = await axios.get(`${API_URL}/channels/${channelId}/posts`);
            setMessages(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            if (!silent) setMsgLoading(false);
        }
    };

    const handleSend = async () => {
        if (!inputText.trim() || !selectedChannel) return;
        try {
            await axios.post(`${API_URL}/message`, {
                channelId: selectedChannel.id,
                message: inputText
            });
            setInputText('');
            fetchHistory(selectedChannel.id, true);
        } catch (err) {
            message.error('Failed to send message');
        }
    };

    return (
        <Layout className="chat-layout" hasSider style={{ height: '100%', background: '#fff' }}>
            <Sider width={300} theme="light" style={{ borderRight: '1px solid #f0f0f0' }}>
                <div style={{ padding: '16px', borderBottom: '1px solid #f0f0f0' }}>
                    <Title level={4}>Care Teams</Title>
                    <Button icon={<ReloadOutlined />} onClick={fetchChannels}>Refresh</Button>
                </div>
                <div style={{ overflowY: 'auto', height: 'calc(100% - 70px)' }}>
                    {loading ? <div style={{ textAlign: 'center', padding: 20 }}><Spin /></div> : (
                        <List
                            itemLayout="horizontal"
                            dataSource={channels}
                            renderItem={item => (
                                <List.Item
                                    className={selectedChannel?.id === item.id ? 'channel-item-selected' : 'channel-item'}
                                    style={{
                                        padding: 12,
                                        cursor: 'pointer',
                                        background: selectedChannel?.id === item.id ? '#e6f7ff' : 'transparent'
                                    }}
                                    onClick={() => setSelectedChannel(item)}
                                >
                                    <List.Item.Meta
                                        avatar={<Avatar icon={item.type === 'D' ? <UserOutlined /> : <TeamOutlined />} style={{ backgroundColor: item.type === 'D' ? '#87d068' : '#1890ff' }} />}
                                        title={item.display_name}
                                        description={item.header || (item.type === 'D' ? 'Direct Message' : 'Public Channel')}
                                    />
                                </List.Item>
                            )}
                        />
                    )}
                </div>
            </Sider>
            <Layout style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%', overflow: 'hidden' }}>
                {/* Header */}
                <div style={{ padding: '16px', borderBottom: '1px solid #f0f0f0', background: '#fff', flexShrink: 0 }}>
                    <Title level={5} style={{ margin: 0 }}>{selectedChannel ? selectedChannel.display_name : 'Select a Chat'}</Title>
                </div>

                {/* Messages Area */}
                <Content style={{ flex: 1, overflowY: 'auto', padding: '20px', background: '#f5f5f5', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                    {msgLoading ? <div style={{ textAlign: 'center', marginTop: 20 }}><Spin /></div> : (
                        messages.map(msg => {
                            const isMe = msg.user_id === 'doctor' || msg.user_id === 'me';
                            return (
                                <div key={msg.id} className={`chat-message-row ${isMe ? 'mine' : 'others'}`}>
                                    {!isMe && <Avatar icon={<UserOutlined />} style={{ marginRight: 8 }} />}
                                    <div className={`chat-bubble ${isMe ? 'mine' : 'others'}`}>
                                        <div>{msg.message}</div>
                                        <div className="chat-timestamp">
                                            {new Date(msg.create_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    )}
                    <div ref={bottomRef} />
                </Content>

                {/* Input Area */}
                <div style={{ padding: '16px', background: '#fff', borderTop: '1px solid #f0f0f0', display: 'flex', gap: 10, flexShrink: 0 }}>
                    <TextArea
                        value={inputText}
                        onChange={e => setInputText(e.target.value)}
                        onPressEnter={(e) => {
                            if (!e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Type a message..."
                        autoSize={{ minRows: 1, maxRows: 4 }}
                        style={{ flex: 1 }}
                    />
                    <Button type="primary" icon={<SendOutlined />} onClick={handleSend} size="large">Send</Button>
                </div>
            </Layout>
        </Layout>
    );
};

export default ChatPage;
