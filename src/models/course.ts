import { useState } from 'react';

export interface CourseRecord {
	id: string;
	name: string;
	instructor: string;
	studentCount: number;
	status: 'Đang mở' | 'Đã kết thúc' | 'Tạm dừng';
	description: string;
}

export default () => {
	const [data, setData] = useState<CourseRecord[]>([]);
	const [visible, setVisible] = useState<boolean>(false);
	const [isEdit, setIsEdit] = useState<boolean>(false);
	const [row, setRow] = useState<CourseRecord>();

	const getDataCourse = () => {
		const dataLocal = localStorage.getItem('courses');
		if (dataLocal) {
			setData(JSON.parse(dataLocal));
		} else {
            const initialData: CourseRecord[] = [
                { id: '1', name: 'Lập trình Web Cơ bản', instructor: 'Nguyen Van A', studentCount: 50, status: 'Đang mở', description: '<p>HTML, CSS, JS cơ bản</p>' },
                { id: '2', name: 'Lập trình ReactJS', instructor: 'Tran Thị B', studentCount: 0, status: 'Tạm dừng', description: '<p>ReactJS Nâng cao</p>' },
            ];
            localStorage.setItem('courses', JSON.stringify(initialData));
			setData(initialData);
		}
	};

	return {
		data,
		visible,
		setVisible,
		row,
		setRow,
		isEdit,
		setIsEdit,
		setData,
		getDataCourse,
	};
};
