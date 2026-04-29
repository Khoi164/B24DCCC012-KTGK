import React from 'react';
import { Card, Row, Col, Typography, Avatar, Divider, Space, Tag } from 'antd';
import { 
	UserOutlined, 
	GithubOutlined, 
	LinkedinOutlined, 
	TwitterOutlined,
	MailOutlined,
	EnvironmentOutlined
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const BlogAbout: React.FC = () => {
	const author = {
		name: 'Nguyễn Văn Admin',
		avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
		bio: 'Xin chào! Mình là một lập trình viên đam mê chia sẻ kiến thức. Mình viết blog này để lưu lại những gì mình học được cũng như chia sẻ nó với mọi người. Mong rằng những bài viết này sẽ giúp ích cho cộng đồng.',
		location: 'Hà Nội, Việt Nam',
		email: 'admin@example.com',
		skills: ['React', 'Node.js', 'TypeScript', 'UmiJS', 'Ant Design', 'Docker'],
		social: {
			github: 'https://github.com',
			linkedin: 'https://linkedin.com',
			twitter: 'https://twitter.com'
		}
	};

	return (
		<div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
			<Card bordered={false} style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
				<Row gutter={[32, 32]} align="middle">
					<Col xs={24} sm={8} style={{ textAlign: 'center' }}>
						<Avatar 
							size={160} 
							src={author.avatar} 
							icon={<UserOutlined />} 
							style={{ border: '4px solid #f0f2f5' }}
						/>
					</Col>
					<Col xs={24} sm={16}>
						<Title level={2} style={{ marginBottom: '8px' }}>{author.name}</Title>
						<Space style={{ color: '#8c8c8c', marginBottom: '16px' }}>
							<Space><EnvironmentOutlined /> {author.location}</Space>
							<Divider type="vertical" />
							<Space><MailOutlined /> {author.email}</Space>
						</Space>
						
						<Paragraph style={{ fontSize: '16px', lineHeight: '1.8' }}>
							{author.bio}
						</Paragraph>

						<div style={{ marginTop: '24px' }}>
							<Space size="large">
								<a href={author.social.github} target="_blank" rel="noreferrer" style={{ color: '#333' }}>
									<GithubOutlined style={{ fontSize: '24px' }} />
								</a>
								<a href={author.social.linkedin} target="_blank" rel="noreferrer" style={{ color: '#0077b5' }}>
									<LinkedinOutlined style={{ fontSize: '24px' }} />
								</a>
								<a href={author.social.twitter} target="_blank" rel="noreferrer" style={{ color: '#1da1f2' }}>
									<TwitterOutlined style={{ fontSize: '24px' }} />
								</a>
							</Space>
						</div>
					</Col>
				</Row>

				<Divider style={{ margin: '32px 0' }} />

				<div>
					<Title level={4} style={{ marginBottom: '16px' }}>Kỹ năng (Skills)</Title>
					<div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
						{author.skills.map(skill => (
							<Tag key={skill} color="geekblue" style={{ padding: '6px 16px', fontSize: '14px', borderRadius: '16px' }}>
								{skill}
							</Tag>
						))}
					</div>
				</div>
			</Card>
		</div>
	);
};

export default BlogAbout;
