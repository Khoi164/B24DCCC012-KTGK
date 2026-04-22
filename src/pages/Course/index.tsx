import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, Col, Input, message, Modal, Popconfirm, Row, Select, Space, Table, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import CourseForm from './components/CourseForm';
import type { CourseRecord } from '@/models/course';

const { Option } = Select;

const CourseManagement = () => {
	const { data, getDataCourse, setRow, isEdit, setVisible, setIsEdit, visible } = useModel('course');
	const [searchText, setSearchText] = useState('');
	const [filterInstructor, setFilterInstructor] = useState<string | null>(null);
	const [filterStatus, setFilterStatus] = useState<string | null>(null);

	useEffect(() => {
		getDataCourse();
	}, []);

	// Lấy danh sách giảng viên uniq
	const instructors = Array.from(new Set(data.map((item) => item.instructor)));

	const handleDelete = (id: string) => {
		const targetCourse = data.find((c) => c.id === id);
		if (targetCourse && targetCourse.studentCount > 0) {
			message.error('Chỉ được xóa khóa học chưa có học viên!');
			return;
		}

		const dataLocal = JSON.parse(localStorage.getItem('courses') || '[]');
		const newData = dataLocal.filter((item: CourseRecord) => item.id !== id);
		localStorage.setItem('courses', JSON.stringify(newData));
		message.success('Xóa khóa học thành công!');
		getDataCourse();
	};

	const columns = [
		{
			title: 'ID',
			dataIndex: 'id',
			key: 'id',
			width: 80,
		},
		{
			title: 'Tên khóa học',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Giảng viên',
			dataIndex: 'instructor',
			key: 'instructor',
		},
		{
			title: 'SL học viên',
			dataIndex: 'studentCount',
			key: 'studentCount',
			sorter: (a: CourseRecord, b: CourseRecord) => a.studentCount - b.studentCount,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: string) => {
				let color = 'green';
				if (status === 'Đã kết thúc') color = 'default';
				if (status === 'Tạm dừng') color = 'volcano';
				return <Tag color={color}>{status}</Tag>;
			},
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: 150,
			align: 'center' as const,
			render: (_: any, record: CourseRecord) => (
				<Space size="middle">
					<Button
						type="link"
						onClick={() => {
							setVisible(true);
							setRow(record);
							setIsEdit(true);
						}}
					>
						Sửa
					</Button>
					<Popconfirm
						title="Bạn có chắc chắn muốn xóa khóa học này?"
						onConfirm={() => handleDelete(record.id)}
						okText="Khóa"
						cancelText="Hủy"
					>
						<Button type="link" danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	const filteredData = data.filter((item) => {
		let match = true;
		if (searchText && !item.name.toLowerCase().includes(searchText.toLowerCase())) {
			match = false;
		}
		if (filterInstructor && item.instructor !== filterInstructor) {
			match = false;
		}
		if (filterStatus && item.status !== filterStatus) {
			match = false;
		}
		return match;
	});

	return (
		<Card title="Quản lý khóa học trực tuyến">
			<Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
				<Col span={6}>
					<Input
						placeholder="Tìm kiếm theo tên khóa học..."
						prefix={<SearchOutlined />}
						value={searchText}
						onChange={(e) => setSearchText(e.target.value)}
						allowClear
					/>
				</Col>
				<Col span={5}>
					<Select
						placeholder="Lọc theo giảng viên"
						style={{ width: '100%' }}
						allowClear
						value={filterInstructor}
						onChange={(val) => setFilterInstructor(val)}
					>
						{instructors.map((inst) => (
							<Option key={inst} value={inst}>
								{inst}
							</Option>
						))}
					</Select>
				</Col>
				<Col span={5}>
					<Select
						placeholder="Lọc theo trạng thái"
						style={{ width: '100%' }}
						allowClear
						value={filterStatus}
						onChange={(val) => setFilterStatus(val)}
					>
						<Option value="Đang mở">Đang mở</Option>
						<Option value="Tạm dừng">Tạm dừng</Option>
						<Option value="Đã kết thúc">Đã kết thúc</Option>
					</Select>
				</Col>
				<Col span={8} style={{ textAlign: 'right' }}>
					<Button
						type="primary"
						icon={<PlusOutlined />}
						onClick={() => {
							setVisible(true);
							setRow(undefined);
							setIsEdit(false);
						}}
					>
						Thêm khóa học
					</Button>
				</Col>
			</Row>

			<Table
				dataSource={filteredData}
				columns={columns}
				rowKey="id"
				bordered
			/>

			<Modal
				destroyOnClose
				footer={null}
				title={isEdit ? 'Chỉnh sửa khóa học' : 'Thêm mới khóa học'}
				visible={visible}
				width={800}
				onCancel={() => {
					setVisible(false);
				}}
			>
				<CourseForm />
			</Modal>
		</Card>
	);
};

export default CourseManagement;
