import React from 'react';
import { Layout, Menu, theme } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    UserOutlined,
    VideoCameraOutlined,
    UploadOutlined,
    TeamOutlined,
    MessageOutlined,
    NotificationOutlined
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

const MainLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const {
        token: { colorBgContainer },
    } = theme.useToken();

    const items = [
        {
            key: '/',
            icon: <UserOutlined />,
            label: 'Dashboard',
        },
        {
            key: '/chat',
            icon: <MessageOutlined />,
            label: 'Chat',
        },
        {
            key: '/polls',
            icon: <VideoCameraOutlined />,
            label: 'Polls',
        },
        {
            key: '/feed',
            icon: <NotificationOutlined />,
            label: 'Feed',
        },
        {
            key: '/consultation',
            icon: <TeamOutlined />,
            label: 'Consultation',
        }
    ];

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider breakpoint="lg" collapsedWidth="0">
                <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)', textAlign: 'center', color: 'white', lineHeight: '32px', fontWeight: 'bold' }}>
                    SynapHealth
                </div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    items={items}
                    onClick={({ key }) => navigate(key)}
                />
            </Sider>
            <Layout>
                <Header style={{ padding: 0, background: colorBgContainer }} />
                <Content style={{ margin: 0, padding: 0, display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)' }}>
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default MainLayout;
