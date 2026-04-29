export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/khoa-hoc',
		name: 'Quản lý khóa học',
		component: './Course',
		icon: 'BookOutlined',
	},
	{
		path: '/blog',
		name: 'Blog',
		icon: 'ReadOutlined',
		routes: [
			{
				path: '/blog/home',
				name: 'Trang chủ Blog',
				component: './Blog/Home',
			},
			{
				path: '/blog/detail/:slug',
				name: 'Chi tiết',
				component: './Blog/Detail',
				hideInMenu: true,
			},
			{
				path: '/blog/about',
				name: 'Giới thiệu',
				component: './Blog/About',
			},
		]
	},
	{
		path: '/admin/blog',
		name: 'Quản lý Blog',
		icon: 'EditOutlined',
		routes: [
			{
				path: '/admin/blog/articles',
				name: 'Bài viết',
				component: './Blog/Admin/Article',
			},
			{
				path: '/admin/blog/tags',
				name: 'Thẻ (Tags)',
				component: './Blog/Admin/Tag',
			},
		]
	},


	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
