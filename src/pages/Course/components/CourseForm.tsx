import { Form, Input, InputNumber, Select, Button, message, Space } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import TinyEditor from '@/components/TinyEditor';
import type { CourseRecord } from '@/models/course';

const { Option } = Select;

const DUMMY_INSTRUCTORS = ['Nguyen Van A', 'Tran Thị B', 'Le Thi C', 'Pham Van D'];

const CourseForm = () => {
	const { row, isEdit, setVisible, getDataCourse, data } = useModel('course');
	const [form] = Form.useForm();

	useEffect(() => {
		if (isEdit && row) {
			form.setFieldsValue(row);
		} else {
			form.resetFields();
		}
	}, [isEdit, row, form]);

	const onFinish = (values: any) => {
		const dataLocal: CourseRecord[] = JSON.parse(localStorage.getItem('courses') || '[]');
		
		// Validate unique name
		const isNameExists = dataLocal.some(
			(course) => course.name.toLowerCase() === values.name.trim().toLowerCase() && course.id !== row?.id
		);

		if (isNameExists) {
			message.error('Tên khóa học đã tồn tại!');
			return;
		}

		if (isEdit && row) {
			const newData = dataLocal.map((item) =>
				item.id === row.id ? { ...item, ...values } : item
			);
			localStorage.setItem('courses', JSON.stringify(newData));
			message.success('Cập nhật khóa học thành công!');
		} else {
			const newCourse: CourseRecord = {
				...values,
				id: Math.random().toString(36).substr(2, 9),
			};
			localStorage.setItem('courses', JSON.stringify([...dataLocal, newCourse]));
			message.success('Thêm khóa học thành công!');
		}
		getDataCourse();
		setVisible(false);
	};

	return (
		<Form
			form={form}
			layout="vertical"
			onFinish={onFinish}
			initialValues={{
				studentCount: 0,
				status: 'Đang mở',
			}}
		>
			<Form.Item
				name="name"
				label="Tên khóa học"
				rules={[
					{ required: true, message: 'Vui lòng nhập tên khóa học!' },
					{ max: 100, message: 'Tên khóa học không được vượt quá 100 ký tự!' }
				]}
			>
				<Input placeholder="Nhập tên khóa học" />
			</Form.Item>

			<Form.Item
				name="instructor"
				label="Giảng viên"
				rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
			>
				<Select placeholder="Chọn giảng viên">
					{DUMMY_INSTRUCTORS.map((inst) => (
						<Option key={inst} value={inst}>
							{inst}
						</Option>
					))}
				</Select>
			</Form.Item>

			<Form.Item
				name="studentCount"
				label="Số lượng học viên"
				rules={[
					{ required: true, message: 'Vui lòng nhập số lượng học viên!' },
					{ type: 'number', min: 0, message: 'Số lượng không được âm!' }
				]}
			>
				<InputNumber style={{ width: '100%' }} placeholder="Nhập số lượng học viên" />
			</Form.Item>

			<Form.Item
				name="status"
				label="Trạng thái"
				rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
			>
				<Select>
					<Option value="Đang mở">Đang mở</Option>
					<Option value="Tạm dừng">Tạm dừng</Option>
					<Option value="Đã kết thúc">Đã kết thúc</Option>
				</Select>
			</Form.Item>

			<Form.Item
				name="description"
				label="Mô tả khóa học"
				rules={[{ required: true, message: 'Vui lòng nhập mô tả!' }]}
			>
				<TinyEditor
					height={300}
				/>
			</Form.Item>

			<div style={{ textAlign: 'right' }}>
				<Space>
					<Button onClick={() => setVisible(false)}>Hủy</Button>
					<Button type="primary" htmlType="submit">
						{isEdit ? 'Cập nhật' : 'Thêm mới'}
					</Button>
				</Space>
			</div>
		</Form>
	);
};

export default CourseForm;
