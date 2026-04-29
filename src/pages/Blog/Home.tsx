import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Input, Tag, Pagination, Typography, Avatar, Empty, Space } from 'antd';
import { SearchOutlined, UserOutlined, CalendarOutlined } from '@ant-design/icons';
import { useModel, history } from 'umi';
import moment from 'moment';

const { Title, Paragraph, Text } = Typography;
const { Meta } = Card;

const BlogHome: React.FC = () => {
	const { articles } = useModel('blog');
	const [searchText, setSearchText] = useState('');
	const [debouncedSearch, setDebouncedSearch] = useState('');
	const [selectedTag, setSelectedTag] = useState<string | null>(null);
	const [currentPage, setCurrentPage] = useState(1);
	const pageSize = 9;

	// Debounce search
	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearch(searchText);
			setCurrentPage(1); // Reset page on new search
		}, 300);
		return () => clearTimeout(timer);
	}, [searchText]);

	const publishedArticles = articles.filter(a => a.status === 'Published');

	const filteredArticles = publishedArticles.filter(a => {
		const matchSearch = a.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
							a.summary.toLowerCase().includes(debouncedSearch.toLowerCase());
		const matchTag = selectedTag ? a.tags.includes(selectedTag) : true;
		return matchSearch && matchTag;
	});

	// Get unique tags for quick filter (optional but good for UX)
	const allTags = Array.from(new Set(publishedArticles.flatMap(a => a.tags)));

	const startIndex = (currentPage - 1) * pageSize;
	const currentArticles = filteredArticles.slice(startIndex, startIndex + pageSize);

	return (
		<div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
			<div style={{ textAlign: 'center', marginBottom: '40px' }}>
				<Title level={1}>Blog Cá Nhân</Title>
				<Paragraph type="secondary" style={{ fontSize: '16px' }}>
					Chia sẻ kiến thức, kinh nghiệm và góc nhìn cá nhân
				</Paragraph>
			</div>

			<Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
				<Col xs={24} md={12} lg={8}>
					<Input
						size="large"
						placeholder="Tìm kiếm bài viết..."
						prefix={<SearchOutlined />}
						value={searchText}
						onChange={e => setSearchText(e.target.value)}
						allowClear
					/>
				</Col>
				<Col xs={24} md={16} lg={16}>
					<div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', height: '100%' }}>
						<Text strong>Lọc theo thẻ:</Text>
						<Tag 
							color={selectedTag === null ? 'blue' : 'default'}
							style={{ cursor: 'pointer', padding: '4px 12px' }}
							onClick={() => { setSelectedTag(null); setCurrentPage(1); }}
						>
							Tất cả
						</Tag>
						{allTags.map(tag => (
							<Tag
								key={tag}
								color={selectedTag === tag ? 'blue' : 'default'}
								style={{ cursor: 'pointer', padding: '4px 12px' }}
								onClick={() => { setSelectedTag(tag); setCurrentPage(1); }}
							>
								{tag}
							</Tag>
						))}
					</div>
				</Col>
			</Row>

			{filteredArticles.length === 0 ? (
				<Empty description="Không tìm thấy bài viết nào" style={{ margin: '60px 0' }} />
			) : (
				<>
					<Row gutter={[24, 24]}>
						{currentArticles.map(article => (
							<Col xs={24} sm={12} md={8} key={article.id}>
								<Card
									hoverable
									cover={
										<div style={{ height: '200px', overflow: 'hidden' }}>
											<img 
												alt={article.title} 
												src={article.avatarUrl || 'https://via.placeholder.com/400x200?text=No+Image'} 
												style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
												onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
												onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
											/>
										</div>
									}
									onClick={() => history.push(`/blog/detail/${article.slug}`)}
									style={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: '12px', overflow: 'hidden' }}
									bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column' }}
								>
									<div style={{ marginBottom: '12px' }}>
										{article.tags.map(tag => (
											<Tag 
												key={tag} 
												color="cyan" 
												onClick={(e) => { 
													e.stopPropagation(); 
													setSelectedTag(tag); 
													setCurrentPage(1); 
												}}
											>
												{tag}
											</Tag>
										))}
									</div>
									<Title level={4} style={{ marginBottom: '8px', lineHeight: '1.4' }} ellipsis={{ rows: 2 }}>
										{article.title}
									</Title>
									<Paragraph type="secondary" ellipsis={{ rows: 3 }} style={{ flex: 1 }}>
										{article.summary}
									</Paragraph>
									<div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
										<Space>
											<Avatar icon={<UserOutlined />} size="small" />
											<Text type="secondary" style={{ fontSize: '12px' }}>{article.author || 'Admin'}</Text>
										</Space>
										<Space>
											<CalendarOutlined style={{ color: '#8c8c8c' }} />
											<Text type="secondary" style={{ fontSize: '12px' }}>
												{moment(article.createdAt).format('DD/MM/YYYY')}
											</Text>
										</Space>
									</div>
								</Card>
							</Col>
						))}
					</Row>
					
					{filteredArticles.length > pageSize && (
						<div style={{ textAlign: 'center', marginTop: '40px' }}>
							<Pagination
								current={currentPage}
								pageSize={pageSize}
								total={filteredArticles.length}
								onChange={page => setCurrentPage(page)}
								showSizeChanger={false}
							/>
						</div>
					)}
				</>
			)}
		</div>
	);
};

export default BlogHome;
