import React, { useState } from 'react';
import { Card, Table, Button, Input, Space, Popconfirm, Modal, Form, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useModel } from 'umi';

const TagManagement: React.FC = () => {
	const { tags, articles, addTag, updateTag, deleteTag } = useModel('blog');
	
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [form] = Form.useForm();

	// Calculate usage count for each tag
	const tagsWithUsage = tags.map(tag => {
		const usageCount = articles.filter(a => a.tags.includes(tag.name)).length;
		return { ...tag, usageCount };
	});

	const columns = [
		{
			title: 'ID',
			dataIndex: 'id',
			key: 'id',
			width: 200,
		},
		{
			title: 'Tên thẻ',
			dataIndex: 'name',
			key: 'name',
			render: (name: string) => <Tag color="blue">{name}</Tag>
		},
		{
			title: 'Số bài viết sử dụng',
			dataIndex: 'usageCount',
			key: 'usageCount',
			sorter: (a: any, b: any) => a.usageCount - b.usageCount,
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
						title={record.usageCount > 0 
							? "Thẻ này đang được sử dụng. Bạn không thể xóa." 
							: "Bạn có chắc chắn muốn xóa thẻ này?"}
						onConfirm={() => deleteTag(record.id)}
						okText="Có"
						cancelText="Không"
						disabled={record.usageCount > 0}
					>
						<Button type="text" danger icon={<DeleteOutlined />} disabled={record.usageCount > 0} />
					</Popconfirm>
				</Space>
			)
		}
	];

	const showModal = () => {
		setEditingId(null);
		form.resetFields();
		setIsModalVisible(true);
	};

	const handleEdit = (record: any) => {
		setEditingId(record.id);
		form.setFieldsValue({ name: record.name });
		setIsModalVisible(true);
	};

	const handleCancel = () => {
		setIsModalVisible(false);
	};

	const handleOk = () => {
		form.validateFields().then(values => {
			if (editingId) {
				updateTag(editingId, values.name);
			} else {
				addTag({
					id: Date.now().toString(),
					name: values.name
				});
			}
			setIsModalVisible(false);
		});
	};

	return (
		<Card title="Quản lý thẻ (Tags)">
			<div style={{ marginBottom: 16, textAlign: 'right' }}>
				<Button type="primary" icon={<PlusOutlined />} onClick={showModal}>
					Thêm thẻ mới
				</Button>
			</div>

			<Table
				columns={columns}
				dataSource={tagsWithUsage}
				rowKey="id"
				bordered
			/>

			<Modal
				title={editingId ? 'Chỉnh sửa thẻ' : 'Thêm thẻ mới'}
				visible={isModalVisible}
				onOk={handleOk}
				onCancel={handleCancel}
				okText="Lưu"
				cancelText="Hủy"
				destroyOnClose
			>
				<Form
					form={form}
					layout="vertical"
				>
					<Form.Item
						name="name"
						label="Tên thẻ"
						rules={[
							{ required: true, message: 'Vui lòng nhập tên thẻ' },
							{ 
								validator: async (_, value) => {
									if (!value) return Promise.resolve();
									// Check unique tag
									const isDuplicate = tags.some(t => t.name.toLowerCase() === value.toLowerCase() && t.id !== editingId);
									if (isDuplicate) {
										return Promise.reject(new Error('Tên thẻ đã tồn tại'));
									}
									return Promise.resolve();
								}
							}
						]}
					>
						<Input placeholder="VD: React, Node.js..." />
					</Form.Item>
				</Form>
			</Modal>
		</Card>
	);
};

export default TagManagement;
