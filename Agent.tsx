import React, { useState } from 'react';
import {
    Layout,
    Typography,
    Card,
    Select,
    InputNumber,
    Button,
    Space,
    Tag,
    Divider,
    Banner,
    Avatar,
    Row,
    Col
} from '@douyinfe/semi-ui';
import {
    IconSetting,
    IconBookmark,
    IconPlus,
    IconDelete,
    IconRefresh
} from '@douyinfe/semi-icons';

const { Header, Content } = Layout;
const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

export default function SmartExamAgent() {
    const [selectedKnowledge, setSelectedKnowledge] = useState([
        '整数平均分的意义及应用',
        '有余数除法的试商'
    ]);

    const [formData, setFormData] = useState({
        grade: '二年级',
        class: '2班',
        subject: '小学数学',
        difficulty: '较易',
        questionCount: 10
    });

    const [knowledgeSettings, setKnowledgeSettings] = useState({
        textbookVersion: '北师大版 (2012)',
        textbook: '小学数学北师大版',
        chapter: '分数等'
    });

    const handleRemoveKnowledge = (knowledge: string) => {
        setSelectedKnowledge(prev => prev.filter(item => item !== knowledge));
    };

    const handleAddKnowledge = () => {
        // 这里可以添加知识点选择逻辑
        console.log('添加知识点');
    };

    const handleClearAll = () => {
        setSelectedKnowledge([]);
    };

    const handleClearTests = () => {
        // 清空试卷选择逻辑
        console.log('清空试卷选择');
    };

    return (
        <Layout style={{ minHeight: '100vh', backgroundColor: '#f5f7fa' }}>
            <Header style={{
                backgroundColor: '#fff',
                borderBottom: '1px solid #e6e8eb',
                padding: '0 32px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                    <Avatar
                        size="large"
                        style={{ backgroundColor: '#1890ff', marginRight: 16 }}
                    >
                        🤖
                    </Avatar>
                    <div>
                        <Title heading={3} style={{ margin: 0, color: '#1890ff' }}>
                            智能出题 Agent
                        </Title>
                        <Text type="tertiary" size="small">
                            基于年级班级和知识点智能生成个性化试卷
                        </Text>
                    </div>
                </div>
            </Header>

            <Content style={{ padding: '32px' }}>
                <Banner
                    type="info"
                    icon={<IconSetting />}
                    closable
                    description="请先完成基本参数设置，然后选择知识点来源"
                    style={{ marginBottom: 24 }}
                />

                <Row gutter={24}>
                    <Col span={16}>
                        {/* 基本参数设置 */}
                        <Card
                            title={
                                <Space>
                                    <IconSetting />
                                    <Text strong>基本参数设置</Text>
                                </Space>
                            }
                            style={{ marginBottom: 24 }}
                            headerStyle={{ backgroundColor: '#fafbfc' }}
                        >
                            <Row gutter={24} style={{ marginBottom: 16 }}>
                                <Col span={12}>
                                    <div style={{ marginBottom: 16 }}>
                                        <Text strong style={{ display: 'block', marginBottom: 8 }}>年级 *</Text>
                                        <Select
                                            value={formData.grade}
                                            onChange={(value) => setFormData(prev => ({...prev, grade: value}))}
                                            style={{ width: '100%' }}
                                        >
                                            <Option value="一年级">一年级</Option>
                                            <Option value="二年级">二年级</Option>
                                            <Option value="三年级">三年级</Option>
                                            <Option value="四年级">四年级</Option>
                                            <Option value="五年级">五年级</Option>
                                            <Option value="六年级">六年级</Option>
                                        </Select>
                                    </div>
                                </Col>
                                <Col span={12}>
                                    <div style={{ marginBottom: 16 }}>
                                        <Text strong style={{ display: 'block', marginBottom: 8 }}>班级 *</Text>
                                        <Select
                                            value={formData.class}
                                            onChange={(value) => setFormData(prev => ({...prev, class: value}))}
                                            style={{ width: '100%' }}
                                        >
                                            <Option value="1班">1班</Option>
                                            <Option value="2班">2班</Option>
                                            <Option value="3班">3班</Option>
                                            <Option value="4班">4班</Option>
                                        </Select>
                                    </div>
                                </Col>
                            </Row>

                            <Row gutter={24} style={{ marginBottom: 16 }}>
                                <Col span={12}>
                                    <div style={{ marginBottom: 16 }}>
                                        <Text strong style={{ display: 'block', marginBottom: 8 }}>学科 *</Text>
                                        <Select
                                            value={formData.subject}
                                            onChange={(value) => setFormData(prev => ({...prev, subject: value}))}
                                            style={{ width: '100%' }}
                                        >
                                            <Option value="小学数学">小学数学</Option>
                                            <Option value="小学语文">小学语文</Option>
                                            <Option value="小学英语">小学英语</Option>
                                        </Select>
                                    </div>
                                </Col>
                                <Col span={12}>
                                    <div style={{ marginBottom: 16 }}>
                                        <Text strong style={{ display: 'block', marginBottom: 8 }}>难度 *</Text>
                                        <Select
                                            value={formData.difficulty}
                                            onChange={(value) => setFormData(prev => ({...prev, difficulty: value}))}
                                            style={{ width: '100%' }}
                                        >
                                            <Option value="容易">容易</Option>
                                            <Option value="较易">较易</Option>
                                            <Option value="中等">中等</Option>
                                            <Option value="较难">较难</Option>
                                            <Option value="困难">困难</Option>
                                        </Select>
                                    </div>
                                </Col>
                            </Row>

                            <div style={{ marginBottom: 16 }}>
                                <Text strong style={{ display: 'block', marginBottom: 8 }}>题目数量 *</Text>
                                <InputNumber
                                    value={formData.questionCount}
                                    onChange={(value) => setFormData(prev => ({...prev, questionCount: value}))}
                                    min={1}
                                    max={50}
                                    style={{ width: 200 }}
                                />
                            </div>
                        </Card>

                        {/* 知识点选择 */}
                        <Card
                            title={
                                <Space>
                                    <IconBookmark />
                                    <Text strong>知识点选择</Text>
                                </Space>
                            }
                            headerStyle={{ backgroundColor: '#fafbfc' }}
                        >
                            <div style={{ marginBottom: 16 }}>
                                <Text type="tertiary" icon={<IconPlus />}>
                                    📚 可以通过学科筛选添加更多知识点
                                </Text>
                            </div>

                            <div style={{ marginBottom: 24 }}>
                                <Text strong>📖 选择知识点：</Text>
                                <Row gutter={16} style={{ marginTop: 12 }}>
                                    <Col span={8}>
                                        <Select
                                            placeholder="教材版本"
                                            value={knowledgeSettings.textbookVersion}
                                            style={{ width: '100%' }}
                                            onChange={(value) => setKnowledgeSettings(prev => ({...prev, textbookVersion: value}))}
                                        >
                                            <Option value="北师大版 (2012)">北师大版 (2012)</Option>
                                            <Option value="人教版 (2019)">人教版 (2019)</Option>
                                            <Option value="苏教版 (2018)">苏教版 (2018)</Option>
                                        </Select>
                                    </Col>
                                    <Col span={8}>
                                        <Select
                                            placeholder="教材"
                                            value={knowledgeSettings.textbook}
                                            style={{ width: '100%' }}
                                            onChange={(value) => setKnowledgeSettings(prev => ({...prev, textbook: value}))}
                                        >
                                            <Option value="小学数学北师大版">小学数学北师大版</Option>
                                            <Option value="小学语文北师大版">小学语文北师大版</Option>
                                        </Select>
                                    </Col>
                                    <Col span={8}>
                                        <Select
                                            placeholder="章节"
                                            value={knowledgeSettings.chapter}
                                            style={{ width: '100%' }}
                                            onChange={(value) => setKnowledgeSettings(prev => ({...prev, chapter: value}))}
                                        >
                                            <Option value="分数等">分数等</Option>
                                            <Option value="整数">整数</Option>
                                            <Option value="小数">小数</Option>
                                        </Select>
                                    </Col>
                                </Row>
                            </div>

                            <div style={{ marginBottom: 16 }}>
                                <Text type="tertiary">添加此章节的知识点：</Text>
                                <br />
                                <Button
                                    type="primary"
                                    icon={<IconPlus />}
                                    onClick={handleAddKnowledge}
                                    style={{ marginTop: 8 }}
                                >
                                    添加章节知识点
                                </Button>
                            </div>

                            <Text type="tertiary">此章节包含 1 个知识点</Text>
                        </Card>
                    </Col>

                    <Col span={8}>
                        {/* 已选择的知识点 */}
                        <Card
                            title={
                                <Text strong>已选择的知识点：</Text>
                            }
                            style={{ position: 'sticky', top: 24 }}
                            headerStyle={{ backgroundColor: '#fafbfc' }}
                        >
                            <div style={{ marginBottom: 16 }}>
                                {selectedKnowledge.map((knowledge, index) => (
                                    <Tag
                                        key={index}
                                        closable
                                        color="blue"
                                        size="large"
                                        onClose={() => handleRemoveKnowledge(knowledge)}
                                        style={{
                                            marginBottom: 8,
                                            marginRight: 8,
                                            padding: '8px 12px',
                                            fontSize: '14px'
                                        }}
                                    >
                                        {knowledge}
                                    </Tag>
                                ))}
                            </div>

                            <Divider />

                            <Space>
                                <Button
                                    type="tertiary"
                                    icon={<IconDelete />}
                                    onClick={handleClearAll}
                                >
                                    📝 清空所有知识点
                                </Button>
                                <Button
                                    type="tertiary"
                                    icon={<IconRefresh />}
                                    onClick={handleClearTests}
                                >
                                    📄 清空试卷选择
                                </Button>
                            </Space>

                            <Divider />

                            <Button
                                type="primary"
                                size="large"
                                block
                                style={{
                                    height: 48,
                                    fontSize: 16,
                                    fontWeight: 'bold',
                                    background: 'linear-gradient(45deg, #1890ff, #40a9ff)',
                                    border: 'none'
                                }}
                            >
                                🚀 生成智能试卷
                            </Button>
                        </Card>
                    </Col>
                </Row>
            </Content>
        </Layout>
    );
}