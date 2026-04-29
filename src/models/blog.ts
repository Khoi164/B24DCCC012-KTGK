import { useState, useEffect } from 'react';
import { message } from 'antd';

export interface TagRecord {
	id: string;
	name: string;
}

export interface ArticleRecord {
	id: string;
	title: string;
	slug: string;
	summary: string;
	content: string;
	avatarUrl: string;
	tags: string[];
	status: 'Draft' | 'Published';
	views: number;
	author: string;
	createdAt: string;
}

export default () => {
	const [articles, setArticles] = useState<ArticleRecord[]>([]);
	const [tags, setTags] = useState<TagRecord[]>([]);

	const loadData = () => {
		const localArticles = localStorage.getItem('blog_articles');
		const localTags = localStorage.getItem('blog_tags');
		
		if (!localArticles || !localTags) {
			// Initialize with some dummy data for demo purposes
			const initialTags: TagRecord[] = [
				{ id: '1', name: 'React' },
				{ id: '2', name: 'Frontend' },
				{ id: '3', name: 'JavaScript' },
			];
			const initialArticles: ArticleRecord[] = [
				{
					id: '101',
					title: 'Hướng dẫn cơ bản về React Hook',
					slug: 'huong-dan-co-ban-ve-react-hook',
					summary: 'React Hook đã thay đổi cách chúng ta viết component. Bài viết này sẽ giới thiệu các hook cơ bản nhất như useState, useEffect.',
					content: '# React Hook là gì?\n\nReact Hook là những hàm cho phép bạn "móc" (hook) vào các tính năng của React như state và lifecycle từ các function component.\n\n## 1. useState\n\nCho phép bạn thêm state vào functional component.\n\n## 2. useEffect\n\nCho phép bạn thực hiện các side effect.\n\n![React Hooks](https://reactjs.org/logo-og.png)',
					avatarUrl: 'https://miro.medium.com/v2/resize:fit:1200/1*y6C4nSjv2Wre8QceO8P10Q.png',
					tags: ['React', 'Frontend'],
					status: 'Published',
					views: 120,
					author: 'Admin',
					createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
				},
				{
					id: '102',
					title: 'Tại sao nên dùng TypeScript?',
					slug: 'tai-sao-nen-dung-typescript',
					summary: 'TypeScript cung cấp static typing giúp giảm thiểu lỗi runtime và cải thiện trải nghiệm phát triển. Cùng tìm hiểu tại sao bạn nên dùng nó.',
					content: '# TypeScript là gì?\n\nTypeScript là một ngôn ngữ lập trình mã nguồn mở do Microsoft phát triển.\n\n**Ưu điểm:**\n- Bắt lỗi sớm trong quá trình code.\n- Hỗ trợ tốt trên các IDE (như VS Code).\n\n> Hãy thử áp dụng TypeScript cho dự án tiếp theo của bạn!',
					avatarUrl: 'https://kinsta.com/wp-content/uploads/2022/10/typescript-vs-javascript-1024x512.jpg',
					tags: ['JavaScript', 'Frontend'],
					status: 'Published',
					views: 345,
					author: 'Admin',
					createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
				}
			];
			
			if (!localArticles) saveArticles(initialArticles);
			if (!localTags) saveTags(initialTags);
		} else {
			setArticles(JSON.parse(localArticles));
			setTags(JSON.parse(localTags));
		}
	};

	useEffect(() => {
		loadData();
	}, []);

	const saveArticles = (newArticles: ArticleRecord[]) => {
		localStorage.setItem('blog_articles', JSON.stringify(newArticles));
		setArticles(newArticles);
	};

	const saveTags = (newTags: TagRecord[]) => {
		localStorage.setItem('blog_tags', JSON.stringify(newTags));
		setTags(newTags);
	};

	const addArticle = (article: ArticleRecord) => {
		const newArticles = [article, ...articles];
		saveArticles(newArticles);
		message.success('Thêm bài viết thành công');
	};

	const updateArticle = (id: string, data: Partial<ArticleRecord>) => {
		const newArticles = articles.map((a) => (a.id === id ? { ...a, ...data } : a));
		saveArticles(newArticles);
		message.success('Cập nhật bài viết thành công');
	};

	const deleteArticle = (id: string) => {
		const newArticles = articles.filter((a) => a.id !== id);
		saveArticles(newArticles);
		message.success('Xóa bài viết thành công');
	};

	const incrementView = (id: string) => {
		const newArticles = articles.map((a) => {
			if (a.id === id) {
				return { ...a, views: a.views + 1 };
			}
			return a;
		});
		saveArticles(newArticles);
	};

	const addTag = (tag: TagRecord) => {
		const newTags = [...tags, tag];
		saveTags(newTags);
		message.success('Thêm thẻ thành công');
	};

	const updateTag = (id: string, name: string) => {
		const newTags = tags.map((t) => (t.id === id ? { ...t, name } : t));
		saveTags(newTags);
		message.success('Cập nhật thẻ thành công');
	};

	const deleteTag = (id: string) => {
		// Kiem tra xem tag co dang duoc su dung khong
		const tagToDelete = tags.find((t) => t.id === id);
		if (tagToDelete) {
			const isUsed = articles.some((a) => a.tags.includes(tagToDelete.name));
			if (isUsed) {
				message.error('Không thể xóa thẻ đang được sử dụng trong bài viết!');
				return;
			}
		}
		const newTags = tags.filter((t) => t.id !== id);
		saveTags(newTags);
		message.success('Xóa thẻ thành công');
	};

	return {
		articles,
		tags,
		loadData,
		addArticle,
		updateArticle,
		deleteArticle,
		incrementView,
		addTag,
		updateTag,
		deleteTag,
	};
};
