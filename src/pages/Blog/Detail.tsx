import React, { useEffect } from 'react';
import { useParams, history, useModel } from 'umi';
import { Card, Typography, Tag, Space, Avatar, Divider, Row, Col, Button } from 'antd';
import { UserOutlined, CalendarOutlined, EyeOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import moment from 'moment';

const { Title, Paragraph, Text } = Typography;

// Simple markdown renderer for basic tags
const simpleMarkdown = (text: string) => {
	if (!text) return { __html: '' };
	let html = text
		.replace(/^### (.*$)/gim, '<h3>$1</h3>')
		.replace(/^## (.*$)/gim, '<h2>$1</h2>')
		.replace(/^# (.*$)/gim, '<h1>$1</h1>')
		.replace(/^\> (.*$)/gim, '<blockquote>$1</blockquote>')
		.replace(/\*\*(.*)\*\*/gim, '<b>$1</b>')
		.replace(/\*(.*)\*/gim, '<i>$1</i>')
		.replace(/!\[(.*?)\]\((.*?)\)/gim, "<img alt='$1' src='$2' style='max-width:100%' />")
		.replace(/\[(.*?)\]\((.*?)\)/gim, "<a href='$2'>$1</a>")
		.replace(/\n$/gim, '<br />');

	// Wrap basic text in paragraphs
	html = html.split('\n\n').map(p => {
		if (p.startsWith('<h') || p.startsWith('<b') || p.startsWith('<img')) return p;
		return `<p>${p.replace(/\n/g, '<br/>')}</p>`;
	}).join('');

	return { __html: html };
};

const BlogDetail: React.FC = () => {
	const params = useParams<{ slug: string }>();
	const { articles, incrementView } = useModel('blog');

	const article = articles.find(a => a.slug === params.slug);

	useEffect(() => {
		if (article?.id) {
			incrementView(article.id);
		}
	}, [article?.id]);

	if (!article) {
		return (
			<div style={{ padding: '40px', textAlign: 'center' }}>
				<Title level={3}>Không tìm thấy bài viết</Title>
				<Button type="primary" onClick={() => history.push('/blog/home')}>Quay lại trang chủ</Button>
			</div>
		);
	}

	// Related articles: same tags, exclude current
	const relatedArticles = articles
		.filter(a => a.id !== article.id && a.status === 'Published')
		.filter(a => a.tags.some(tag => article.tags.includes(tag)))
		.slice(0, 3); // take top 3

	return (
		<div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
			<Button 
				type="link" 
				icon={<ArrowLeftOutlined />} 
				onClick={() => history.goBack()}
				style={{ marginBottom: '24px', padding: 0 }}
			>
				Quay lại danh sách
			</Button>

			<Card bordered={false} style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
				<div style={{ textAlign: 'center', marginBottom: '32px' }}>
					{article.tags.map(tag => (
						<Tag color="cyan" key={tag} style={{ marginBottom: '16px' }}>{tag}</Tag>
					))}
					<Title level={1} style={{ marginTop: 0 }}>{article.title}</Title>
					<Space split={<Divider type="vertical" />} style={{ color: '#8c8c8c' }}>
						<Space><Avatar icon={<UserOutlined />} size="small" /> {article.author}</Space>
						<Space><CalendarOutlined /> {moment(article.createdAt).format('DD/MM/YYYY')}</Space>
						<Space><EyeOutlined /> {article.views + 1} lượt xem</Space>
					</Space>
				</div>

				{article.avatarUrl && (
					<div style={{ textAlign: 'center', marginBottom: '40px' }}>
						<img 
							src={article.avatarUrl} 
							alt={article.title} 
							style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '8px', objectFit: 'cover' }} 
						/>
					</div>
				)}

				<div 
					className="markdown-body" 
					style={{ fontSize: '16px', lineHeight: '1.8' }}
					dangerouslySetInnerHTML={simpleMarkdown(article.content)} 
				/>
				
				<Divider style={{ margin: '40px 0' }} />

				{relatedArticles.length > 0 && (
					<div style={{ marginTop: '40px' }}>
						<Title level={3} style={{ marginBottom: '24px' }}>Bài viết liên quan</Title>
						<Row gutter={[24, 24]}>
							{relatedArticles.map(rel => (
								<Col xs={24} md={8} key={rel.id}>
									<Card
										hoverable
										cover={
											<div style={{ height: '150px', overflow: 'hidden' }}>
												<img 
													alt={rel.title} 
													src={rel.avatarUrl || 'https://via.placeholder.com/300x150?text=No+Image'} 
													style={{ width: '100%', height: '100%', objectFit: 'cover' }}
												/>
											</div>
										}
										onClick={() => history.push(`/blog/detail/${rel.slug}`)}
										style={{ borderRadius: '8px', overflow: 'hidden' }}
									>
										<Title level={5} ellipsis={{ rows: 2 }}>{rel.title}</Title>
										<Space style={{ color: '#8c8c8c', fontSize: '12px' }}>
											<CalendarOutlined /> {moment(rel.createdAt).format('DD/MM/YYYY')}
										</Space>
									</Card>
								</Col>
							))}
						</Row>
					</div>
				)}
			</Card>
		</div>
	);
};

export default BlogDetail;
