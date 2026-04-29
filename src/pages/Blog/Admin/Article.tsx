import React, { useState } from 'react';
import { Card, Table, Space, Button, Input, Select, Tag, Popconfirm, Modal, Form, Row, Col } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import moment from 'moment';

const { Option } = Select;
const { TextArea } = Input;

const ArticleManagement: React.FC = () => {
	const { articles, tags, addArticle, updateArticle, deleteArticle } = useModel('blog');
	
	const [searchText, setSearchText] = useState('');
	const [statusFilter, setStatusFilter] = useState<string | null>(null);
	
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [form] = Form.useForm();

	const filteredData = articles.filter(item => {
		let match = true;
		if (searchText && !item.title.toLowerCase().includes(searchText.toLowerCase())) {
			match = false;
		}
		if (statusFilter && item.status !== statusFilter) {
			match = false;
		}
		return match;
	});

	const columns = [
		{
			title: 'Tiêu đề',
			dataIndex: 'title',
			key: 'title',
			render: (text: string, record: any) => (
				<div>
					<div style={{ fontWeight: 'bold' }}>{text}</div>
					<div style={{ fontSize: '12px', color: '#8c8c8c' }}>{record.slug}</div>
				</div>
			)
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: string) => (
				<Tag color={status === 'Published' ? 'green' : 'default'}>
					{status === 'Published' ? 'Đã đăng' : 'Nháp'}
				</Tag>
			)
		},
		{
			title: 'Thẻ',
			dataIndex: 'tags',
			key: 'tags',
			render: (itemTags: string[]) => (
				<>
					{itemTags.map(tag => (
						<Tag key={tag} color="blue">{tag}</Tag>
					))}
				</>
			)
		},
		{
			title: 'Lượt xem',
			dataIndex: 'views',
			key: 'views',
			sorter: (a: any, b: any) => a.views - b.views,
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'createdAt',
			key: 'createdAt',
			render: (date: string) => moment(date).format('DD/MM/YYYY HH:mm'),
			sorter: (a: any, b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: 150,
			align: 'center' as const,
			render: (_: any, record: any) => (
				<Space size="middle">
					<Button 
						type="text" 
						icon={<EditOutlined style={{ color: '#1890ff' }} />} 
						onClick={() => handleEdit(record)}
					/>
					<Popconfirm
						title="Bạn có chắc chắn muốn xóa bài viết này?"
						onConfirm={() => deleteArticle(record.id)}
						okText="Có"
						cancelText="Không"
					>
						<Button type="text" danger icon={<DeleteOutlined />} />
					</Popconfirm>
				</Space>
			)
		}
	];

	const showModal = () => {
		setEditingId(null);
		form.resetFields();
		// Set default values
		form.setFieldsValue({ status: 'Draft', tags: [] });
		setIsModalVisible(true);
	};

	const handleEdit = (record: any) => {
		setEditingId(record.id);
		form.setFieldsValue(record);
		setIsModalVisible(true);
	};

	const handleCancel = () => {
		setIsModalVisible(false);
	};

	const handleOk = () => {
		form.validateFields().then(values => {
			if (editingId) {
				updateArticle(editingId, values);
			} else {
				addArticle({
					id: Date.now().toString(),
					...values,
					views: 0,
					author: 'Admin',
					createdAt: new Date().toISOString()
				});
			}
			setIsModalVisible(false);
		});
	};

	// Generate slug automatically
	const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (!editingId) {
			const title = e.target.value;
			const slug = title.toLowerCase()
				.normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove accents
				.replace(/[^\w\s-]/g, '') // remove non-alphanumeric chars
				.replace(/\s+/g, '-') // replace spaces with hyphens
				.replace(/-+/g, '-'); // remove consecutive hyphens
			form.setFieldsValue({ slug });
		}
	};

	return (
		<Card title="Quản lý bài viết">
			<Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
				<Col span={8}>
					<Input
						placeholder="Tìm kiếm theo tiêu đề..."
						prefix={<SearchOutlined />}
						value={searchText}
						onChange={e => setSearchText(e.target.value)}
						allowClear
					/>
				</Col>
				<Col span={6}>
					<Select
						placeholder="Lọc theo trạng thái"
						style={{ width: '100%' }}
						allowClear
						value={statusFilter}
						onChange={val => setStatusFilter(val)}
					>
						<Option value="Draft">Nháp</Option>
						<Option value="Published">Đã đăng</Option>
					</Select>
				</Col>
				<Col span={10} style={{ textAlign: 'right' }}>
					<Button type="primary" icon={<PlusOutlined />} onClick={showModal}>
						Thêm bài viết mới
					</Button>
				</Col>
			</Row>

			<Table
				columns={columns}
				dataSource={filteredData}
				rowKey="id"
				bordered
			/>

			<Modal
				title={editingId ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}
				visible={isModalVisible}
				onOk={handleOk}
				onCancel={handleCancel}
				width={800}
				okText="Lưu"
				cancelText="Hủy"
				destroyOnClose
			>
				<Form
					form={form}
					layout="vertical"
				>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item
								name="title"
								label="Tiêu đề"
								rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
							>
								<Input onChange={handleTitleChange} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name="slug"
								label="Slug"
								rules={[{ required: true, message: 'Vui lòng nhập slug' }]}
							>
								<Input />
							</Form.Item>
						</Col>
					</Row>
					<Form.Item
						name="summary"
						label="Tóm tắt"
						rules={[{ required: true, message: 'Vui lòng nhập tóm tắt' }]}
					>
						<TextArea rows={2} />
					</Form.Item>
					<Form.Item
						name="avatarUrl"
						label="Ảnh đại diện (URL)"
					>
						<Input />
					</Form.Item>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item
								name="tags"
								label="Thẻ (Tags)"
								rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 thẻ' }]}
							>
								<Select mode="multiple" placeholder="Chọn thẻ">
									{tags.map(tag => (
										<Option key={tag.name} value={tag.name}>{tag.name}</Option>
									))}
								</Select>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name="status"
								label="Trạng thái"
								rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
							>
								<Select>
									<Option value="Draft">Nháp</Option>
									<Option value="Published">Đã đăng</Option>
								</Select>
							</Form.Item>
						</Col>
					</Row>
					<Form.Item
						name="content"
						label="Nội dung (Markdown)"
						rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
					>
						<TextArea rows={12} style={{ fontFamily: 'monospace' }} />
					</Form.Item>
				</Form>
			</Modal>
		</Card>
	);
};

export default ArticleManagement;
