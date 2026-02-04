import React, { useState } from 'react';
import { Card, Statistic, Row, Col } from 'antd';
import { UserOutlined, MessageOutlined } from '@ant-design/icons';

const Dashboard = () => {
    return (
        <div>
            <h2>Doctor Dashboard</h2>
            <Row gutter={16}>
                <Col span={8}>
                    <Card>
                        <Statistic title="Active Patients" value={12} prefix={<UserOutlined />} />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic title="Unread Messages" value={5} prefix={<MessageOutlined />} />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic title="Pending Consultations" value={3} />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
