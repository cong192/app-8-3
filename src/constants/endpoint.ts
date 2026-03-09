// đầu mục API cho authen--------------------
export const AUTH_LOGIN = "login"; // đăng nhập

// đầu mục API cho tour sản phẩm--------------------
export const GET_TTC_TOUR_SP = "tour/thongtinchung/getData"; // lấy thông tin chung tour sản phẩm
export const GET_CHUONG_TRINH_TOUR = "tour/chuongtrinh/getData"; // lấy thông tin chương trình tour
export const UPDATE_STATUS_TOUR = "tour/thongtinchung/updateStatus"; //cập nhật trạng thái tour sản phẩm
export const SAVE_TOUR_SAN_PHAM = "tour/thongtinchung/saveData"; // Lưu thông tin chung tour sản phẩm
export const GET_TOUR_SAN_PHAM_BY_ID = "tour/thongtinchung/getDataById"; //Lấy thông tin tour sản phẩm theo id
export const EXPORT_TOUR_CHIET_TINH = "tour/chiettinh/export/excel"; //export tour chieets tinhs
export const EXPORT_TOUR_CHIET_TINH_WORD = "tour/chiettinh/export/word-or-pdf"; //export tour chieets tinhs
export const CLEAR_CHUONG_TRINH_TOUR = "tour/chuongtrinh/clearData"; // Xoá thông tin chương trình tour theo id
export const GET_CHUONG_TRINH_TOUR_BY_ID = "/tour/chuongtrinh/getDataById"; // Lấy thông tin chương trình tour theo id

export const SAVE_CHUONG_TRINH_TOUR = "/tour/chuongtrinh/saveData"; // Lưu thông tin chương trình tour
export const TTC_DOWNLOAD_FILES = "tour/thongtinchung/downloadFiles"; //Tải xuống thông tin chung tour sản phẩm
export const SAVE_THONG_TIN_TOUR_SAN_PHAM = "tour/thongtin/saveData"; // Lưu thông tin tour sản phẩm
export const GET_THONG_TIN_TOUR_BY_ID = "tour/thongtin/getData"; //lấy thông tin tour sản phẩm
export const GET_CHIET_TINH_TOUR_SP = "tour/chiettinh/getData"; // lấy thông tin chiết tính tour sản phẩm

export const GET_THOI_GIAN_AP_DUNG = "tour/chiettinh/getThoiGianApDung"; // lấy danh sách thời gian áp dụng
export const GET_QUAN_LY_KHOANG_KHACH = "tour/chiettinh/getQuanLyKhoangKhach"; // lấy danh sách quản lý khoang khách
export const CHECK_TOUR_CHIET_TINH = "tour/chiettinh/checkTourChietTinh"; // kiểm tra tour chiết tính
export const SAVE_TAB_CHIET_TINH = "tour/chiettinh/saveTabChietTinh"; // lưu tab chiết tính
export const XOA_TAB_CHIET_TINH = "tour/chiettinh/xoaTabChietTinh"; // xóa tab chiết tính
export const XOA_KHOANG_KHACH = "tour/chiettinh/deleteQuanLyKhoangKhach"; //xoá khảng khách đã cấu hình

export const SAVE_QUAN_LY_KHOANG_KHACH = "tour/chiettinh/saveQuanLyKhoangKhach"; //Lưu dữ liệu quản lý khoảng khách
export const SAVE_THOI_GIAN_AP_DUNG = "tour/chiettinh/saveThoiGianApDung"; //Lưu cấu hình thời gian áp dụng
export const DELETE_THOI_GIAN_AP_DUNG = "tour/chiettinh/deleteThoiGianApDung"; //xoá thời gian áp dụng
export const GET_DANH_SACH_GIA_TRE_EM = "tour/chiettinh/getGiaTreEm"; // lấy danh sách giá trẻ em
export const SAVE_GIA_TRE_EM = "tour/chiettinh/saveGiaTreEm"; //Lưu cấu hình giá trẻ em
export const DELETE_GIA_TRE_EM = "tour/chiettinh/deleteGiaTreEm"; //xoá giá trẻ em

export const LAY_CAU_HINH_KHACH_SAN_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhKhachSanTheoMapCTCT"; //lấy cấu hình khách sạn theo map CTCT
export const SAVE_CAU_HINH_KHACH_SAN = "tour/chiettinh/saveCauHinhKhachSan"; //lưu cấu hình khách sạn
export const UPDATE_CAU_HINH_KHACH_SAN_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhKhachSanTheoMapCTCT"; //cập nhật cấu hình khách sạn theo map CTCT
export const DELETE_CAU_HINH_KHACH_SAN = "tour/chiettinh/xoaCauHinhKhachSan"; //xoá cấu hình khách sạn

export const LAY_CAU_HINH_DU_THUYEN_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhDuThuyenTheoMapCTCT"; //lấy cấu hình du thuyền theo map CTCT
export const SAVE_CAU_HINH_DU_THUYEN = "tour/chiettinh/saveCauHinhDuThuyen"; //lưu cấu hình du thuyền
export const UPDATE_CAU_HINH_DU_THUYEN_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhDuThuyenTheoMapCTCT"; //cập nhật cấu hình du thuyền theo map CTCT
export const DELETE_CAU_HINH_DU_THUYEN = "tour/chiettinh/xoaCauHinhDuThuyen"; //xoá cấu hình du thuyền

export const SAVE_CAU_HINH_HDV = "tour/chiettinh/saveCauHinhHdv"; //lưu cấu hình hdv
export const UPDATE_CAU_HINH_HDV_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhHdvTheoMapCTCT"; //cập nhật cấu hình hdv theo map CTCT
export const DELETE_CAU_HINH_HDV = "tour/chiettinh/xoaCauHinhHdv"; //xoá cấu hình hdv
export const LAY_CAU_HINH_HDV_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhHdvTheoMapCTCT"; //lấy cấu hình hdv theo map CTCT
export const SAVE_CAU_HINH_NHA_HANG = "tour/chiettinh/saveCauHinhNhaHang"; //lưu cấu hình nhà hàng
export const LAY_CAU_HINH_NHA_HANG_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhNhaHangTheoMapCTCT"; // lấy cấu hình nhà hàng theo map CTCT
export const DELETE_CAU_HINH_NHA_HANG = "tour/chiettinh/xoaCauHinhNhaHang"; // xoá cấu hình nhà hàng

export const LAY_CAU_HINH_VE_MAY_BAY_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhMayBayTheoMapCTCT"; //lay cấu hình vé máy bay theo map CTCT
export const SAVE_CAU_HINH_VE_MAY_BAY = "tour/chiettinh/saveCauHinhMayBay"; //lưu cấu hình vé máy bay
export const UPDATE_CAU_HINH_VE_MAY_BAY_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhMayBayTheoMapCTCT"; //cập nhật cấu hình vé máy bay theo map CTCT
export const DELETE_CAU_HINH_VE_MAY_BAY = "tour/chiettinh/xoaCauHinhMayBay"; //xoá cấu hình vé máy bay

export const LAY_CAU_HINH_VISA_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhVisaTheoMapCTCT"; //lấy cấu hình visa theo map CTCT
export const SAVE_CAU_HINH_VISA = "tour/chiettinh/saveCauHinhVisa"; //lưu cấu hình visa
export const UPDATE_CAU_HINH_VISA_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhVisaTheoMapCTCT"; //cập nhật cấu hình visa theo map CTCT
export const DELETE_CAU_HINH_VISA = "tour/chiettinh/xoaCauHinhVisa"; //xoá cấu hình visa

export const LAY_CAU_HINH_VE_THUYEN_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhVeThuyenTheoMapCTCT"; //lấy cấu hình vé thuyền theo map CTCT
export const SAVE_CAU_HINH_VE_THUYEN = "tour/chiettinh/saveCauHinhVeThuyen"; //lưu cấu hình vé thuyền
export const UPDATE_CAU_HINH_VE_THUYEN_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhVeThuyenTheoMapCTCT"; //cập nhật cấu hình vé thuyền theo map CTCT
export const DELETE_CAU_HINH_VE_THUYEN = "tour/chiettinh/xoaCauHinhVeThuyen"; //xoá cấu hình vé thuyền

export const LAY_CAU_HINH_VE_XE_BUS_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhBusTheoMapCTCT"; //lấy cấu hình vé xe bus theo map CTCT
export const SAVE_CAU_HINH_VE_XE_BUS = "tour/chiettinh/saveCauHinhBus"; //lưu cấu hình vé xe bus
export const UPDATE_CAU_HINH_VE_XE_BUS_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhBusTheoMapCTCT"; //cập nhật cấu hình vé xe bus theo map CTCT
export const DELETE_CAU_HINH_VE_XE_BUS = "tour/chiettinh/xoaCauHinhBus"; //xoá cấu hình vé xe bus

export const LAY_CAU_HINH_DVK_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhDvkTheoMapCTCT"; //lấy cấu hình dịch vụ khác theo map CTCT
export const SAVE_CAU_HINH_DVK = "tour/chiettinh/saveCauHinhDvk"; //lưu cấu hình dịch vụ khác
export const UPDATE_CAU_HINH_DVK_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhDvkTheoMapCTCT"; //cập nhật cấu hình dịch vụ khác theo map CTCT
export const DELETE_CAU_HINH_DVK = "tour/chiettinh/xoaCauHinhDvk"; //xoá cấu hình dịch vụ khác

export const LAY_CAU_HINH_VE_TAU_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhVeTauTheoMapCTCT"; //lấy cấu hình vé tàu
export const SAVE_CAU_HINH_VE_TAU = "tour/chiettinh/saveCauHinhVeTau"; //lưu cấu hình vé tàu
export const UPDATE_CAU_HINH_VE_TAU_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhVeTauTheoMapCTCT"; //cập nhật cấu hình vé tàu theo map CTCT
export const DELETE_CAU_HINH_VE_TAU = "tour/chiettinh/xoaCauHinhVeTau"; //xoá cấu hình vé tàu

export const UPDATE_CAU_HINH_NHA_HANG_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhNhaHangTheoMapCTCT"; // cập nhật cấu hình nhà hàng theo map CTCT

export const SAVE_CAU_HINH_VE_THANG_CANH =
	"tour/chiettinh/saveCauHinhVeThangCanh"; // lưu cấu hình vé thang cảnh
export const DELETE_CAU_HINH_VE_THANG_CANH =
	"tour/chiettinh/xoaCauHinhVeThangCanh"; // xoá cấu hình vé thang cảnh
export const LAY_CAU_HINH_VE_THANG_CANH_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhVeThangCanhTheoMapCTCT"; // lấy cấu hình vé thang cảnh theo map CTCT
export const UPDATE_CAU_HINH_VE_THANG_CANH_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhVeThangCanhTheoMapCTCT"; // cập nhật cấu hình vé thang cảnh theo map CTCT

export const SAVE_CAU_HINH_LAND_TOUR = "tour/chiettinh/saveCauHinhLandTour"; // lưu cấu hình land tour
export const DELETE_CAU_HINH_LAND_TOUR = "tour/chiettinh/xoaCauHinhLandTour"; // xoá cấu hình land tour
export const LAY_CAU_HINH_LAND_TOUR_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhLandTourTheoMapCTCT"; // lấy cấu hình land tour theo map CTCT
export const UPDATE_CAU_HINH_LAND_TOUR_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhLandTourTheoMapCTCT"; // cập nhật cấu hình land tour theo map CTCT

export const LAY_CAU_HINH_O_TO_THEO_MAP_CTCT =
	"tour/chiettinh/layCauHinhOtoTheoMapCTCT"; // Lấy cấu hình ô tô theo mã ctct
export const SAVE_CAU_HINH_O_TO = "tour/chiettinh/saveCauHinhOTo"; // Lưu cấu hình ô tô theo mã ctct
export const UPDATE_CAU_HINH_O_TO_THEO_MAP_CTCT =
	"tour/chiettinh/updateCauHinhOtoTheoMapCTCT"; // cập nhật cấu hình ô tô theo mã ctct
export const CHANGE_LOAI_TONG = "/tour/chiettinh/changeLoaiTong"; // thay đổi loại tổng
export const DELETE_CAU_HINH_O_TO = "tour/chiettinh/xoaCauHinhOTo"; // xoá cấu hình ô tô
export const DELETE_CAU_HINH_OTO_ONE = "tour/chiettinh/delete-oto"; // xoá cấu hình ô tô theo id

export const UPDATE_TY_GIA = "/tour/chiettinh/updateTyGia"; // cập nhật tỷ giá
export const DELETE_CHUONG_TRINH_TOUR = "tour/chuongtrinh/deleteData"; // xoá chương trình tour
export const CHANGE_TRAVEL_DATE = "tour/chuongtrinh/change-travel-date"; // thay đổi ngày hành trình này cho ngày khác
export const GET_DETAIL_TRE_EM = "tour/chiettinh/getDetailTreEm"; //lấy tổng chi phí trẻ em
export const GET_BANG_GiA = "tour/banggia/getData"; //lấy bảng giá tour sản phẩm
export const GET_CAU_HINH_LAI_TRE_EM = "tour/chiettinh/profit-view/child"; //lấy cấu hình lãi trẻ em
export const GET_CAU_HINH_LAI_NGUOI_LON = "tour/chiettinh/profit-view"; //lấy cấu hình lãi người lớn
export const CLONE_TOUR_SP = "tour/thongtinchung/cloneTour"; // nhân bản tour sản phẩm
export const GET_LAY_THOI_GIAN_AP_DUNG = "tour/chiettinh/layThoiGianApDung"; // Lấy thời gian áp dụng
// đầu mục API cho location--------------------
export const GET_DS_QUOC_GIA = "category/danhSachQuocGia"; // lấy danh sách quốc gia
export const GET_DS_TINH_THANH_PHO = "category/danhSachTinhThanhPho"; // lấy danh sách tỉnh thành phố
export const GET_DS_DIA_DIEM = "category/danhSachDiaDiem"; // lấy danh sách địa điểm

// đầu mục API cho danh mục--------------------
//Tỷ giá
export const LAY_DANH_SACH_TY_GIA = "category/getDmTyGiaQuyDoi"; // lấy danh sách tỷ giá
export const CAP_NHAT_TRANG_THAI_TY_GIA = "category/changeStatusDmTyGiaQuyDoi"; // câp nhật trạng thái tỷ giá
export const SAVE_TY_GIA_QUY_DOI = "category/saveDmTyGiaQuyDoi"; // lưu tỷ giá quy đổi
export const EDIT_TY_GIA_QUY_DOI = "category/editDmTyGiaQuyDoi"; //chỉnh sửa tỷ giá quy đổi

//đầu mục api cho loại hình du lịch
export const GET_DANH_SACH_LH_DU_LICH = "category/getDmLoaiHinhDuLich"; // lấy danh sách loại hình du lịch
export const SAVE_DATA_LHDL = "category/saveDmLoaiHinhDuLich"; //lưu loại hình du lịch
export const EDIT_DATA_LHDL = "category/editDmLoaiHinhDuLich"; // sửa loại hình du lịch/ có sửa cả status

//đầu mục api cho loại tour
export const GET_DM_LOAI_TOUR = "category/getDmLoaiTour"; // lấy danh mục loại tour
export const SAVE_DM_LOAI_TOUR = "category/saveDmLoaiTour"; // lưu danh mục loại tour
export const EDIT_DM_LOAI_TOUR = "category/editDmLoaiTour"; // sửa danh mục loại tour/ có sửa cả status

//đầu mục api cho nhà cung cấp--------------------
export const GET_TTC_DATA = "nnc/thongtinchung/getData"; // lấy thông tin chung nhà cung cấp
export const GET_DANH_SACH_NCC = "nnc/thongtinchung/danhSachNcc"; // lấy thông tin chung nhà cung cấp
export const GET_DATA_HDV_TU_DO = "nnc/thongtinchung/getDataHdvTuDo"; // lấy dữ liệu hướng dẫn viên tự do
export const UPDATE_NCC_STATUS = "nnc/thongtinchung/updateStatus"; // cập nhật trạng thái nhà cung cấp
export const SAVE_NCC = "nnc/thongtinchung/saveData"; // lưu dữ liệu nhà cung cấp
export const GET_DM_VAT = "category/getDmVat";
export const GET_DATA_NCC_BY_ID = "nnc/thongtinchung/getDataById"; // lấy dữ liệu nhà cung cấp theo id
export const GET_DM_HANG_SAO = "category/getDmHangSao"; // lấy danh mục hạng sao
export const GET_DM_QUY_MO_PHONG = "category/getDmQuyMoPhong"; // lấy danh mục quy mô phòng
export const GET_DM_LOAI_KHACH_SAN = "category/getDmLoaiKhachSan"; // lấy danh mục loại khách sạn
export const GET_DM_PC_AM_THUC = "category/getDmPcAmThuc"; // lấy danh mục phong cach ẩm thực
export const GET_DM_QUY_MO_NH = "category/getDmQuyMoNh"; // lấy danh mục quy mô nhà hàng
export const GET_DM_DONG_DU_THUYEN = "category/getDmDongDuThuyen"; // lấy danh mục dòng du thuyền
export const GET_DM_HANG_DU_THUYEN = "category/getDmHangDuThuyen"; // lấy danh mục hãng du thuyền
export const SAVE_HDV_TU_DO = "nnc/thongtinchung/saveHdvTuDo"; // lưu hướng dẫn viên tự do
export const GET_DATA_HDV_TU_DO_BY_ID = "nnc/thongtinchung/getDataHdvTuDoById"; // lấy dữ liệu hướng dẫn viên tự do theo id
export const GET_DM_LOAI_THE_HDV = "category/getDmLoaiTheHdv"; // lấy danh mục loại thẻ hướng dẫn viên
export const GET_DM_NGOAI_NGU = "category/getDmNgoaiNgu"; // lấy danh mục ngoại ngữ
export const SAVE_LIEN_HE = "ncc/lienhe/saveData"; // lưu dữ liệu liên hệ
export const GET_DATA_LIEN_HE = "ncc/lienhe/getData"; // lấy dữ liệu liên hệ
export const GET_DATA_LIEN_HE_BY_ID = "ncc/lienhe/getDataById"; // lấy dữ liệu liên hệ theo id
export const GET_DM_NGAN_HANG = "category/getDmNganHang"; // lấy danh mục ngân hàng
export const GET_DATA_TKNH = "/ncc/tknh/getData"; // lấy dữ liệu tài khoản ngân hàng
export const GET_DATA_TKNH_BY_CODE = "/ncc/tknh/getDataByMaNcc"; // lấy dữ liệu tài khoản ngân hàng theo mã ncc
export const SAVE_TKNH = "ncc/tknh/saveData"; // lưu dữ liệu tài khoản ngân hàng
export const GET_DATA_TKNH_BY_ID = "ncc/tknh/getDataById"; // lấy dữ liệu tài khoản ngân hàng theo id
export const GET_DM_LOAI_XE = "category/getDmLoaiXe"; // lấy danh mục loại xe
export const GET_DM_SO_CHO = "category/getDmSoCho"; // lấy danh mục số chỗ
export const GET_DM_HINH_THUC_GIA = "category/getDmHinhThucGia"; // lấy danh mục hình thức giá
export const GET_DM_TY_GIA = "category/getDmTyGia"; // lấy danh mục tỷ giá

export const SAVE_DATA_DVOTO = "ncc/dvOto/saveData"; // lưu dữ liệu dịch vụ ô tô
export const GET_DATA_DVOTO = "ncc/dvOto/getData"; // lấy dữ liệu dịch vụ ô tô
export const UPDATE_STATUS_DVOTO = "ncc/dvOto/updateStatusTranxTime"; // cập nhật trạng thái dịch vụ ô tô
export const GET_DATA_DVOTO_BY_ID = "/ncc/dvOto/getDataById"; // lấy dữ liệu dịch vụ ô tô theo id
export const SAVE_DATA_DVNHAHANG = "ncc/dvNhaHang/saveData"; // lưu dữ liệu dịch vụ nhà hàng
export const GET_DATA_DVNHAHANG = "ncc/dvNhaHang/getData"; // lấy dữ liệu dịch vụ nhà hàng
export const GET_DATA_DVNHAHANG_BY_ID = "ncc/dvNhaHang/getDataById"; // lấy dữ liệu dịch vụ nhà hàng theo id
export const UPDATE_STATUS_DVNHAHANG = "ncc/dvNhaHang/updateStatusTranxTime"; // cập nhật trạng thái dịch vụ nhà hàng
export const SAVE_DATA_LOAI_CABIN = "ncc/loaicabin/saveData"; // lưu dữ liệu loại cabin
export const GET_DATA_LOAI_CABIN = "ncc/loaicabin/getData"; // lấy dữ liệu loại cabin
export const GET_DATA_LOAI_CABIN_BY_ID = "/ncc/loaicabin/getDataById"; // lấy dữ liệu loại cabin theo id
export const SAVE_DATA_DVHDV = "ncc/dvhdv/saveData"; // lưu dữ liệu dịch vụ hướng dẫn viên
export const GET_DATA_DVHDV = "ncc/dvhdv/getData"; // lấy dữ liệu dịch vụ hướng dẫn viên
export const GET_DATA_DVHDV_BY_ID = "ncc/dvhdv/getDataById"; // lấy dữ liệu dịch vụ hướng dẫn viên theo id
export const UPDATE_STATUS_DVHDV = "ncc/dvhdv/updateStatusTranxTime"; // cập nhật trạng thái dịch vụ hướng dẫn viên
export const SAVE_DATA_DV_MAY_BAY = "ncc/dvMayBay/saveData"; // lưu dữ liệu dịch vụ máy bay
export const GET_DATA_DV_MAY_BAY_BY_ID = "ncc/dvMayBay/getDataById"; // lấy dữ liệu dịch vụ máy bay theo id
export const GET_DATA_DV_MAY_BAY = "ncc/dvMayBay/getData"; // lấy dữ liệu dịch vụ máy bay
export const UPDATE_STATUS_DV_MAY_BAY = "ncc/dvMayBay/updateStatusTranxTime"; // cập nhật trạng thái dịch vụ máy bay
export const GET_DM_HANG_HANG_KHONG = "/category/getDmHangHangKhong"; // lấy danh mục hãng hàng không
export const SAVE_DATA_VE_THUYEN = "ncc/vethuyen/saveData"; // lưu dữ liệu vé thuyền
export const GET_DATA_VE_THUYEN = "ncc/vethuyen/getData"; // lấy dữ liệu vé thuyền
export const GET_DATA_VE_THUYEN_BY_ID = "ncc/vethuyen/getDataById"; // lấy dữ liệu vé thuyền theo id
export const UPDATE_STATUS_VE_THUYEN = "ncc/vethuyen/updateStatusTranxTime"; // cập nhật trạng thái vé thuyền
export const GET_DM_VISA = "category/getDmVisa"; // lấy danh mục visa
export const SAVE_DATA_VISA = "ncc/dvVisa/saveData"; // lưu dữ liệu visa
export const GET_DATA_VISA = "ncc/dvVisa/getData"; // lấy dữ liệu visa
export const GET_DATA_VISA_BY_ID = "ncc/dvVisa/getDataById"; // lấy dữ liệu visa theo id
export const UPDATE_STATUS_VISA = "ncc/dvVisa/updateStatusTranxTime"; // cập nhật trạng thái visa
export const SAVE_DATA_VE_THANG_CANH = "ncc/vethangcanh/saveData"; // lưu dữ liệu vé thang cảnh
export const GET_DATA_VE_THANG_CANH = "ncc/vethangcanh/getData"; // lấy dữ liệu vé thang cảnh
export const UPDATE_STATUS_VE_THANG_CANH =
	"ncc/vethangcanh/updateStatusTranxTime"; // cập nhật trạng thái vé thang cảnh
export const GET_DATA_VE_THANG_CANH_BY_ID = "ncc/vethangcanh/getDataById"; // lấy dữ liệu vé thang cảnh theo id
export const SAVE_DATA_VE_XE_BUS = "ncc/vexebus/saveData"; // lưu dữ liệu vé xe bus
export const GET_DATA_VE_XE_BUS = "ncc/vexebus/getData"; // lấy dữ liệu vé xe bus
export const GET_DATA_VE_XE_BUS_BY_ID = "ncc/vexebus/getDataById"; // lấy dữ liệu vé xe bus theo id
export const UPDATE_STATUS_VE_XE_BUS = "ncc/vexebus/updateStatusTranxTime"; // cập nhật trạng thái vé xe bus
export const SAVE_DATA_VE_TAU = "ncc/vetau/saveData"; // lưu dữ liệu vé tàu
export const GET_DATA_VE_TAU = "ncc/vetau/getData"; // lấy dữ liệu vé tàu
export const GET_DATA_VE_TAU_BY_ID = "ncc/vetau/getDataById"; // lấy dữ liệu vé tàu theo id
export const UPDATE_STATUS_VE_TAU = "ncc/vetau/updateStatusTranxTime"; // cập nhật trạng thái vé tàu
export const GET_DM_DICH_VU_KHAC = "ncc/thongtinchung/getDmDichVu"; // lấy danh mục dịch vụ
export const SAVE_DATA_DV_LAND_TOUR = "ncc/dvLandTour/saveData"; // lưu dữ liệu dịch vụ land tour
export const GET_DATA_DV_LAND_TOUR = "ncc/dvLandTour/getData"; // lấy dữ liệu dịch vụ land tour
export const GET_DATA_DV_LAND_TOUR_BY_ID = "ncc/dvLandTour/getDataById"; // lấy dữ liệu dịch vụ land tour theo id
export const UPDATE_STATUS_DV_LAND_TOUR =
	"ncc/dvLandTour/updateStatusTranxTime"; // cập nhật trạng thái dịch vụ land tour
export const GET_DM_LOAI_KHACH = "/category/getDmLoaiKhach"; // lấy danh mục loại khách
export const SAVE_DATA_HANG_PHONG = "ncc/hangphong/saveData"; // lưu dữ liệu hạng phòng
export const GET_DATA_HANG_PHONG = "ncc/hangphong/getData"; // lấy dữ liệu hạng phòng
export const GET_DATA_HANG_PHONG_BY_ID = "ncc/hangphong/getDataById"; // lấy dữ liệu hạng phòng theo id
export const GET_DM_TIEN_ICH = "category/getDmTienIch"; // lấy dữ liệu danh mục tiện ích
export const SAVE_DATA_DVK = "ncc/dvkhac/saveData"; // lưu data dịch vụ khác
export const GET_DATA_DVK_BY_ID = "ncc/dvkhac/getDataById"; //lấy data dịch vụ khác theo id
export const GET_DATA_DVK = "ncc/dvkhac/getData"; //Lấy data dịch vụ khác
export const UPDATE_STATUS_DVK = "ncc/dvkhac/updateStatusTranxTime"; // cập nhật trạng thái dịch vụ khác
export const EXPORT_EXCEL_NCC = "ncc/files/export/excel"; // xuất excel ncc
export const IMPORT_EXCEL_NCC = "ncc/files/import/excel"; // nhập excel ncc
export const DOWNLOAD_TEMPLATE_EXCEL_NCC = "ncc/files/export/download-template"; // tải mẫu excel ncc

export const SAVE_DATA_DV_GIA_CABIN = "ncc/giacabin/saveData"; //lưu dịch vụ giá cabin
export const GET_DATA_DV_GIA_CABIN = "ncc/giacabin/getData"; // lấy dịch vụ giá cabin
export const GET_DATA_DV_GIA_CABIN_BY_ID = "ncc/giacabin/getDataById"; //lấy dữ liệu giá cabin theo id
export const UPDATE_STATUS_DV_GIA_CABIN = "ncc/giacabin/updateStatus"; // cập nhật trạng thái giá cabin
export const UPDATE_STATUS_GIA_CABIN_TRANXTIME =
	"ncc/giacabin/updateStatusTranxTime"; // cập nhật trạng thái tranxtime giá cabin
export const SAVE_DATA_DV_GIA_PHONG = "ncc/giaphong/saveData"; //lưu dịch vụ giá phòng
export const UPDATE_STATUS_GIA_PHONG_TRANXTIME =
	"ncc/giaphong/updateStatusTranxTime"; // cập nhật trạng thái tranxtime giá phòng
export const GET_DATA_DV_GIA_PHONG_BY_ID = "ncc/giaphong/getDataById"; // lấy giá phòng theo id
export const GET_DATA_DM_KIEU_PHONG = "category/getDmKieuPhong"; // lấy danh mục kiểu phòng
export const GET_DATA_GIA_PHONG = "ncc/giaphong/getData"; //lấy dữ liệu giá phòng
export const GET_DATA_GIA_PHONG_THEO_ID_CHUNG = "ncc/giaphong/getData"; // lấy dữ liệu giá phòng theo id chung

export const GENERATE_QR_CODE = "ncc/tknh/qrcode"; // tạo mã QR cho tài khoản ngân hàng
export const READ_QR_CODE = "ncc/tknh/readqrcode"; // đọc mã QR cho tài khoản ngân hàng

// đầu mục api cho file --------------------
export const UPLOAD = "files/upload";
export const GET_BY_IDS = "files/get-by-ids";
export const DELETE_BY_IDS = "files/delete-by-ids";

// đầu mục API cho báo giá hành trình
export const GET_BG_THEO_HANH_TRINH_BY_TONG_QUAN_ID =
	"baogia/getBgTheoHanhTrinhByTongQuanId"; // lấy báo giá theo hành trình theo tổng quan id
export const SAVE_BG_THEO_HANH_TRINH = "baogia/saveBgTheoHanhTrinh"; // lưu báo giá hành trình
export const UPDATE_BG_THEO_HANH_TRINH = "baogia/updateBgTheoHanhTrinh"; // cập nhật báo giá hành trình
export const GET_HANH_TRINH_BY_BG_THEO_HANH_TRINH_ID =
	"baogia/getHanhTrinhByBgTheoHanhTrinhId"; // lấy hành trình theo báo giá hành trình id
export const SAVE_HANH_TRINH = "baogia/saveHanhTrinh"; // lưu hành trình
export const SAVE_GB_THONG_TIN_TOUR = "baogia/saveThongTinTour"; //lưu thông tin tour của báo giá theo hành trình
export const GET_DATA_THONG_TIN_TOUR_BY_HANH_TRINH_ID =
	"baogia/getThongTinTourByBgTheoHanhTrinhId"; //Lấy thông tin tour theo hành trình id
export const GET_DETAIL_TOUR_BY_ID = "tour/thongtin/getData"; // lấy thông tin tour theo id chung
export const LAY_THONG_TIN_CHI_TIET_SALE_RATE =
	"baogia/layThongTinChietTinhSale"; // lấy thông tin chi tiết sale rate
export const SAVE_THUE_GTGT = "baogia/saveThueGTGT"; // lưu thuế GTGT
export const SAVE_CT_SALE = "baogia/saveCTSale"; // lưu chi tiết sale rate
export const SAVE_CT_SALE_CHI_TIET = "baogia/saveCTSaleChiTiet"; // lưu chi tiết chi tiết sale rate trong modal
export const SAVE_CT_SALE_DICH_VU = "baogia/saveCTSaleDichVu"; // lưu chi tiết dịch vụ cho một hàng dịch vụ trong bảng bên ngoài khi nhập tay
export const GET_CT_SALE_CHI_TIET = "baogia/getCTSaleChiTiet"; // lấy chi tiết sale rate theo id
export const GET_DS_NHOM_TRE_EM = "baogia/getDsNhomTreEm"; // lấy danh sách nhóm trẻ em
export const DELETE_CT_SALE_DICH_VU = "baogia/deleteCTSaleDichVu"; // xóa chi tiết dịch vụ của một hàng dịch vụ
export const DELETE_CT_SALE_NCC = "baogia/deleteCTSaleNcc"; // xóa chi tiết nhà cung cấp của một hàng dịch vụ
export const GET_CAU_HINH_LOI_NHUAN = "baogia/getCauHinhLoiNhuan"; // lấy cấu hình lợi nhuận
export const SAVE_CAU_HINH_LOI_NHUAN = "baogia/saveCauHinhLoiNhuan"; // lưu cấu hình lợi nhuận
export const DELETE_CAU_HINH_LOI_NHUAN = "baogia/deleteCauHinhLoiNhuan"; // lưu cấu hình lợi nhuận

export const DELETE_BAO_GIA_HANH_TRINH = "baogia/deleteHanhTrinh"; // xóa báo giá hành trình
export const CHECK_CHANGE_DATA = "baogia/checkChangeData"; // kiểm tra thay đổi dữ liệu tab
export const GET_DATA_TAB_CHIET_TINH = "tour/chiettinh/getDataTabChietTinh"; // lấy dữ liệu tab chiết tính theo map ctct

// đầu mục API cho báo giá--------------------
export const LAY_TRANG_THAI = "baogia/layTrangThai"; // lấy trạng thái
export const LAY_TRANG_THAI_BO_SUNG = "baogiabosung/layTrangThai"; // lấy trạng thái
export const UPDATE_STATUS = "baogia/updateTrangThai"; // cập nhật trạng thái báo giá chinhs
export const UPDATE_STATUS_BS = "baogiabosung/updateTrangThaiBgBoSung"; // cập nhật trạng thái báo giá bổ sung
export const GET_DANH_SACH_BAO_GIA = "baogia/getData"; // lấy danh sách báo giá
export const GET_DANH_SACH_BAO_GIA_CHINH = "baogia/getData"; // lấy danh sách báo giá
export const XOA_MOT_BAO_GIA = "baogia/deleteBaoGia"; // xóa một báo giá
export const GET_DM_LOAI_KHACH_HANG = "category/getDmLoaiKhachHang"; // lấy danh mục loại khách hàng
export const GET_DM_GIA_AP_DUNG = "category/getDmGiaApDung"; // lấy danh mục loại khách hàng
export const GET_DM_LOAI_AP_DUNG = "category/getDmLoaiApDung"; // lấy danh mục loại khách hàng
export const GET_DM_TY_GIA_HE_THONG = "category/getDmTyGiaHeThong"; // lấy danh mục tỷ giá hệ thống
export const GET_DM_DO_TUOI = "category/getDmDoTuoi"; // Lấy danh sách độ tuổi của trẻ em
export const SEND_MAIL_TO_CUSTOMER = "email/gui-khach-hang"; // gửi mail cho khách hàng
export const GET_DATA_CONFIG = "common/getConfigs"; // lấy danh sách config: BG,BK{"LY_DO_HUY, LY_DO_TRA_LAI"}
// export const GET_DM_VAT = 'category/getDmDoTuoi'; // Lấy danh sách độ tuổi của trẻ em
export const SAVE_TONG_QUAN = "baogia/saveTongQuan"; // lưu tổng quan
export const SAVE_TONG_QUAN_DICH_VU = "baogia/bgTheoDichVu/saveTongQuan"; // lưu tổng quan
export const UPDATE_TONG_QUAN = "baogia/updateTongQuan"; // cập nhật tổng quan
export const GET_TONG_QUAN_BY_ID = "baogia/getTongQuanById"; // lấy tổng quan theo id
export const GET_DM_DICH_VU = "category/getDmDichVu"; // lấy danh mục dịch vụ
export const GET_DM_BUA_AN = "category/getDmBuaAn"; // lấy danh mục bữa ăn
export const GET_DM_LOAI_TIEN = "category/getDmTyGia"; // lấy danh mục bữa ăn
export const GET_DS_BAO_GIA_BO_SUNG = "baogia/getDsBaoGiaBs";
export const GET_DS_BAO_GIA_BO_SUNG_NEW = "baogiabosung/getData";
export const GET_BGDV = "baogia/bgTheoDichVu/getBgTongQuanDv";

// export const GET_DS_BAO_GIA_BO_SUNG = '/baogiabosung/getData';
export const SAVE_BAO_GIA_BO_SUNG = "baogiabosung/saveBaoGiaBoSung"; //lưu báo giá bổ sung
export const UPDATE_BAO_GIA_BO_SUNG = "baogiabosung/updateBoSung"; //Cập nhật báo giá bổ sung
export const UPDATE_BAO_GIA_BO_SUNG_NHOM_KHACH = "baogiabosung/updateNhomKhach"; //Cập nhật báo giá bổ sung nhóm khách
export const DELETE_BAO_GIA_BO_SUNG_NHOM_KHACH = "baogiabosung/deleteNhomKhach"; //Xoá báo giá bổ sung nhóm khách
export const GET_BAO_GIA_BO_SUNG_BY_ID = "baogiabosung/getBoSungById"; //lấy báo giá bổ sung theo id
export const GET_DS_KH_THEO_DK = "category/khach-hang/list";
export const GET_DS_NCC_THEO_DK = "nnc/thongtinchung/getData";

//Đầu mục api báo giá bổ sung hành trình
//tab hành trình báo giá bổ sung theo hành trình
export const SAVE_BO_SUNG_HANH_TRINH = "baogiabosung/saveBoSungHanhTrinh"; //lưu bổ sung hành trình
export const GET_HANH_TRINH_BY_BO_SUNG_ID =
	"baogiabosung/getHanhTrinhByBoSungId"; // lấy thông tin hành trình theo bổ sung id
export const DELETE_BO_SUNG_HANH_TRINH = "baogiabosung/deleteBoSungHanhTrinh"; // xoá bổ sung hành trình
//tab thông tin tour báo giá bổ sung theo hành trình
export const SAVE_BO_SUNG_THONG_TIN_TOUR =
	"baogiabosung/saveBoSungThongTinTour"; // lưu bổ sung thông tin tour
export const GET_THONG_TIN_TOUR_BY_BO_SUNG_ID =
	"baogiabosung/getBoSungThongTinTourByBoSungId"; // lấy bổ sung thông tin tour theo id
//tab salerate báo giá bổ sung theo hành trình
export const GET_SALE_RATE_DETAIL =
	"baogiabosung/layThongTinBoSungChietTinhSale"; // lấy thông tin chiết tính sale bổ sung
export const SAVE_SALE_RATE = "baogiabosung/saveBoSungCTSale"; // lưu thông tin chiết tính sale bổ sung
export const SAVE_BS_CT_SALE_DICH_VU = "baogiabosung/saveBoSungCTSaleDichVu"; // lưu chi tiết dịch vụ cho một hàng dịch vụ trong bảng bên ngoài khi nhập tay
export const GET_BS_CT_SALE_CHI_TIET = "baogiabosung/getBoSungCTSaleChiTiet"; // lấy thông tin chi tiết 1 dịch vụ
export const SAVE_BO_SUNG_CT_SALE_CHI_TIET =
	"baogiabosung/saveBoSungCTSaleChiTiet"; // lưu chi tiết chi tiết sale rate trong modal
export const GET_DANH_SACH_BS_NHOM_TRE_EM = "baogiabosung/getDsNhomTreEm"; // lấy danh sách nhóm trẻ em báo giá bổ sung
export const DELETE_BS_CT_SALE_NCC = "baogiabosung/deleteBoSungCTSaleNcc"; //xóa chi tiết nhà cung cấp của một hàng dịch vụ
export const DELETE_BS_CT_SALE_DICH_VU =
	"baogiabosung/deleteBoSungCTSaleDichVu"; // xóa chi tiết dịch vụ của một hàng dịch vụ
// đầu mụi api cho báo giá bổ sung dịch vụ
export const GET_BAO_GIA_BO_SUNG_DICH_VU =
	"baogiabosungdichvu/layThongTinBgBoSungDichVu"; //lấy báo giá bổ sung dịch vụ
export const GET_DV_BO_SUNG_BY_NCC = "baogiabosungdichvu/layDvBoSungByNcc"; // lấy báo giá dịch vụ bổ sung theo nhà cung cấp
export const SAVE_BAO_GIA_BO_SUNG_DICH_VU = "baogiabosungdichvu/saveTongQuan"; //lưu tổng quan báo giá bổ sung dịch vụ
export const SAVE_THONG_TIN_DICH_VU = "baogiabosungdichvu/saveTTDichVu"; // lưu thông tin dịch vụ bổ sung
export const SAVE_TT_DV_TRE_EM = "baogiabosungdichvu/saveTTDichVuTE"; // lưu thông tin dịch vụ bổ sung trẻ em
export const DELETE_THONG_TIN_DICH_VU_NL =
	"baogia/baogiabosungdichvu/deleteDvNL"; // xoá thông tin dịch vụ người lớn
export const DELETE_THONG_TIN_NCC = "baogiabosungdichvu/deleteNcc"; // xoá thông tin nhà cung cấp
export const DELETE_THONG_TIN_TRE_EM = "baogiabosungdichvu/deleteDvTE"; // xoá thông tin dịch vụ trẻ em
export const SAVE_THONG_TIN_DV_NL = "baogiabosungdichvu/saveTTDichVuNL"; // lưu thông tin dịch vụ người lớn
export const GET_TONG_QUAN_BAO_GIA_BO_SUNG_DICH_VU =
	"baogiabosungdichvu/getBgTongQuan"; // lấy tổng quan báo giá bổ sung dịch vụ
export const UPDATE_CHIET_KHAU_BO_SUNG_DV =
	"baogiabosungdichvu/update-chiet-khau"; // cập nhật chiết khấu báo giá bổ sung dịch vụ
export const LAY_THONG_TIN_BAO_GIA_BO_SUNG_THEO_NHOM =
	"baogiabosungdichvu/layThongTinBgBoSungDichVuTheoNhom"; //lấy thông tin báo giá bổ sung theo nhóm
export const LUU_THONG_TIN_DV_NL_THEO_NHOM = "baogiabosungdichvu/saveBsNhomNL"; //lưu thông tin báo giá bổ sung theo nhóm
export const CAP_NHAT_CHIET_KHAU_THEO_NHOM =
	"baogiabosungdichvu/update-chiet-khau-NhomNLTe"; //cập nhật chiết khấu theo nhóm
export const LUU_THONG_TIN_DV_TRE_EM_THEO_NHOM =
	"baogiabosungdichvu/seveBsNhomTE"; //lưu thông tin trẻ em theo nhóm
export const XOA_DICH_VU_TRE_EM = "baogiabosungdichvu/deleteDvNhomTe"; //xóa dịch vụ trẻ em
export const LUU_TT_DICH_VU_THEO_NHOM =
	"baogiabosungdichvu/saveTTDichVuTheoNhom"; //lưu dịch vụ theo nhóm
export const LAY_DV_BS_THEO_NCC = "baogiabosungdichvu/layDvBoSungTheoNhomByNcc"; //lấy dịch vụ bổ sung theo nhà cung cấp
export const XOA_NCC_THEO_NHOM = "baogiabosungdichvu/deleteNccNhomNL"; //xóa nhà cung cấp theo nhóm

// đầu mục api cho báo giá tour theo mẫu --------------------
export const GET_BAO_GIA_TOUR_THEO_MAU = "bg-tour-mau/get-data-tour"; // lấy dữ liệu báo giá tour theo mẫu
export const SAVE_BAO_GIA_TOUR_THEO_MAU = "bg-tour-mau/save"; // lưu dữ liệu báo giá tour theo mẫu
export const GET_DATA_DETAIL_TOUR_MAU = "bg-tour-mau/detail"; // lấy dữ liệu chi tiết tour mẫu
export const GET_THOI_GIAN_TOUR = "bg-tour-mau/get-thoi-gian"; //lấy thời gian tour
export const GET_THONG_TIN_NL_TE_BOOKING = "bg-tour-mau/get-tong-quan"; //lấy số lượng trẻ em, người lớn cho báo giá tour mẫu
//người dùng
export const GET_LIST_USER = "user/find-all"; //lấy dữ liệu danh sách user
export const USER_GET_DETAIL = "user/find-by-user"; //detail user
export const USER_EDIT = "user/edit"; //edit user
export const USER_CREATE = "user/create"; // tạo user
export const GET_LIST_ROLE = "roles/find-all"; //lấy dữ liệu danh sách role
export const GET_DETAIL_ROLE = "roles/"; //lấy dữ liệu chi tiết role
export const GET_ROLE_DEFAULT = "roles/default-menus"; //lấy dữ liệu chi tiết role default
export const SAVE_ROLE = "roles"; //lưu role
export const GET_USER_BY_ROLE_ID = "user/find-by-role"; //lấy user theo role id
//Thông báo
export const ALERT_GET = "alert/config"; //lưu role
export const ALERT_SAVE = "alert"; //lưu role
export const ALERT_SWITCH = "alert/toggle-operator"; //switch operator

// đầu mục API cho báo giá dịch vụ
export const GET_NCC_DICH_VU_KHACH_SAN = "tour/chiettinh/getNccKhachSan"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_DU_THUYEN = "tour/chiettinh/getNccDuThuyen"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_O_TO = "tour/chiettinh/getNccOto"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_NHA_HANG = "tour/chiettinh/getNccNhaHang"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_HDV = "tour/chiettinh/getNccHdv"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_MAY_BAY = "tour/chiettinh/getNccMayBay"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_VE_THUYEN = "tour/chiettinh/getNccVeThuyen"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_VE_TAU = "tour/chiettinh/getNccVeTau"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_VISA = "tour/chiettinh/getNccVisa"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_VE_BUS = "tour/chiettinh/getNccVeBus"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_DICH_VU_KHAC = "tour/chiettinh/getNccDvk"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_VE_THANG_CANH = "tour/chiettinh/getNccVeThangCanh"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ
export const GET_NCC_DICH_VU_LANDTOUR = "tour/chiettinh/getNccLandTour"; // lấy danh sách dịch vụ của các nhà cung cấp theo loại dịch vụ

export const SAVE_TT_DICH_VU = "baogia/bgTheoDichVu/saveTTDichVu"; // lưu thông tin dịch vụ
export const GET_TT_DICH_VU_BY_NCC = "baogia/bgTheoDichVu/getTTDichVuByNcc"; // lấy thông tin dịch vu qua id nhà cung cấp
export const GET_BAO_GIA_THEO_DV = "baogia/bgTheoDichVu/getBgTheoDichVu"; // lấy thông tin dịch vu qua id nhà cung cấp
export const DELETE_NCC_BGDV = "baogia/bgTheoDichVu/deleteNcc"; // xóa nhà cung cấp ở table báo giá dịch vụ
export const DELETE_DVNL_BGDV = "baogia/bgTheoDichVu/deleteDvNL"; // xóa dịch vụ người lớn ở table báo giá dịch vụ
export const UPDATE_CHIET_KHAU = "baogia/bgTheoDichVu/update-chiet-khau"; // xóa dịch vụ người lớn ở table báo giá dịch vụ
export const DELETE_DVTE_BGDV = "baogia/bgTheoDichVu/deleteDvTE"; // xóa dịch vj trẻ em ở table báo giá dịch vụ
export const SAVE_DVNL_BGDV = "baogia/bgTheoDichVu/saveTTDichVuNL"; // Lưu dịch vụ người lớn ở table báo giá dịch vụ
export const SAVE_DVTE_BGDV = "baogia/bgTheoDichVu/saveTTDichVuTE"; // Lưu dịch vụ trẻ em ở table báo giá dịch vụ
//Api gửi mail báo giá
export const GUI_MAIL_BAO_GIA = "baogia/guiMailBaoGia"; // gửi mail báo giá
export const LAY_THONG_TIN_MAIL_BAO_GIA = "baogia/layThongTinMailBaoGia"; // lấy thông tin mail báo giá
export const EXPORT_FILE_BAO_GIA = "baogia/exportFileBaoGia"; // export file báo giá
//Đầu mục API BOOKING
export const GET_BOOKING_DATA = "booking/get-data"; // lấy danh sách booking
export const GET_STATUS = "booking/lay-trang-thai"; //lấy trạng thái booking
export const GET_TONG_QUAN = "booking/tong-quan"; //lấy data tổng quan
export const GET_TONG_QUAN_HANH_TRINH = "booking/tong-quan/hanh-trinh"; //lấy tổng quan hành trình booking
export const SAVE_TAB_THONG_TIN_CHUNG =
	"booking/tong-quan/thong-tin-chung/save"; //lưu tab thông tin chung
export const GET_DATA_THONG_TIN_CHUNG = "booking/tong-quan/thong-tin-chung"; //lây tổng quan thông tin chung
export const STATUS_UPDATE = "booking/update-status"; //cập nhật trạng thái
export const GET_TOTAL_COST = "booking/tong-quan/tong-chi-phi"; //lấy dữ liệu tổng chi phí booking
export const LUU_DON_DAT_DICH_VU = "booking/datdichvu/luuDonDatDichVu"; //lưu đơn đặt dịch vụ
export const GET_CHI_TIET_DON_DAT_DICH_VU =
	"booking/datdichvu/layChiTietDonDatDichVu"; // lấy chi tiết đơn đặt dịch vụ
export const GET_DANH_SACH_DON_DAT_DICH_VU =
	"booking/datdichvu/danhSachDonDatDichVu"; // lấy danh sách đơn đặt dịch vụ
export const UPDATE_STATUS_DON_DAT_DICH_VU =
	"booking/datdichvu/updateTrangThai"; // cập nhật trạng thái đơn đặt dịch vụ
export const LAY_THONG_TIN_MAIL = "booking/datdichvu/layThongTinMail"; //lấy thông tin mail
export const GUI_MAIL_DAT_DICH_VU = "booking/datdichvu/guiMailDatDichVu"; //gửi mail đặt dịch vụ
export const CAU_HINH_LAI_BOOKING = "booking/sale-rate/cau-hinh"; // lấy cấu hình lãi booking
export const LAY_THONG_TIN_PHIEU_XAC_NHAN = "booking/layThongTinPhieuXacNhan"; // lấy thông tin phiếu xác nhận
export const GUI_MAIL_PHIEU_XAC_NHAN = "booking/guiMailPhieuXacNhan"; // gửi mail phiếu xác nhận

// booking salerate dịch vụ
export const BK_GET_DICH_VU_LE = "booking/sale-rate/dich-vu-le"; // lấy thông tin dịch vu lẻ
export const BK_GET_TT_DICH_VU_BY_NCC = "booking/sale-rate/dich-vu-le/detail"; //lấy thông tin vào modal update dịch vụ
export const BK_SAVE_TT_DICH_VU = "booking/sale-rate/dich-vu-le/edit"; // lưu và sauwr dịch vụ
export const BK_SR_DELETE_DVNL = "booking/sale-rate/dich-vu-le/delete-nl"; //
export const BK_SR_DELETE_NCC = "booking/sale-rate/dich-vu-le/delete-ncc"; //
export const BK_SR_DELETE_DVTE = "booking/sale-rate/dich-vu-le/delete-te"; //
export const BK_SR_UPDATE_CHIET_KHAU =
	"booking/sale-rate/dich-vu-le/update-chiet-khau"; // cập nhật chiết khấu sale rate booking
export const BK_CHUYEN_DH = "booking/sale-rate/dich-vu-le/chuyen-dh"; // chuyển điều hành
export const BK_ROLLBACK = "booking/sale-rate/dich-vu-le/rollback"; // rollback
export const BK_CANCEL = "booking/sale-rate/dich-vu-le/huy"; // hủy ncc salerate

//booking op rate
export const BK_OP_GET_DICH_VU_LE = "booking-op/dich-vu-le"; // lấy thông tin dịch vu lẻ ở op rate
export const BK_OP_ACTION = "booking-op/dich-vu-le/action"; //  booking op action approve và reject
export const BK_OP_GET_TT_DICH_VU_BY_NCC = "booking-op/dich-vu-le/detail"; //lấy thông tin vào modal update dịch vụ op
export const BK_OP_SAVE_TT_DICH_VU = "booking-op/dich-vu-le/edit"; // lưu tt dịch vu modal, nl, te
export const BK_OP_DELETE_DVNL = "booking-op/dich-vu-le/delete-nl"; // xóa người lớn ở booking op
export const BK_OP_DELETE_NCC = "booking-op/dich-vu-le/delete-ncc"; // xóa ncc ở booking op
export const BK_OP_DELETE_DVTE = "booking-op/dich-vu-le/delete-te"; // xóa trẻ em ở booking op
export const BK_OP_UPDATE_CHIET_KHAU =
	"booking-op/dich-vu-le/update-chiet-khau"; // cập nhật chiết khấu op booking
export const BK_OP_CANCEL = "booking-op/dich-vu-le/cancel"; // hủy trạng thái op
export const BK_NCC_CUA_BK = "booking-op/get-data-ncc"; // lấy nhà cung cấp của booking
//lịch sử
export const GET_THOI_GIAN_CHUYEN_DIEU_HANH_HT =
	"booking-op/thoi-gian-chuyen-dieu-hanh"; //
export const GET_LICH_SU_OP_HANH_TRINH = "booking-op/history"; // lấy lịch sử booking op hành trình
export const GET_LICH_SU_OP_DICH_VU_LE = "booking-op/dich-vu-le/history"; // lấy lịch sử booking op dịch vụ lẻ

//booking khoản thu, khoản chi
export const KT_GET_DANH_SACH_KHOAN_THU = "ketoan/danhSachPhieuThu"; //danh sách phiếu thu / khoản thu
export const KT_GET_DANH_SACH_KHOAN_CHI = "ketoan/danhSachPhieuChi"; //danh sách phiếu chi / khoản chi
export const KT_TAO_PHIEU_THU = "ketoan/taoPhieuThu"; //tạo phiếu thu
export const KT_TAO_PHIEU_CHI = "ketoan/taoPhieuChi"; //tạo phiếu chi
export const GET_THONG_TIN_TOUR = "booking/tong-quan/thong-tin-tour"; //lấy dữ liệu thông tin tour

//kế toán
export const KT_DM_LOAI_PHIEU = "ketoan/loai-phieu"; // cập nhật chiết khấu op booking
export const KT_SAVE_LOAI_PHIEU = "ketoan/taoPhieuChi"; // lưu phiếu chi
export const GET_TRANG_THAI_PHIEU_THU = "ketoan/danhSachTrangThaiPhieuThu"; //lấy thông tin trạng thái phiếu thu
export const GET_TRANG_THAI_PHIEU_CHI = "ketoan/danhSachTrangThaiPhieuChi"; //lấy thông tin trạng thái phiếu chi
export const GET_TRANG_THAI_PHIEU_DIEU_CHINH =
	"ketoan/danhSachTrangThaiPhieuDieuChinh"; //lấy trạng thái phiếu điều chỉnh
export const EXPORT_PHIEU = "ketoan/xuatFilePhieuThuChi"; //xuất phiếu

// Đầu mục API booking salerate hành trình
export const BK_GET_SALE_RATE = "/booking/sale-rate"; // lấy dữ liệu hành trình cho booking salerate // lưu dữ liệu hành trình cho booking salerate chọn từ modal
export const BK_SAVE_SALE_RATE_TEXT = "/booking/sale-rate/save-text"; // lưu dữ liệu hành trình cho booking salerate nhập tay
export const BK_DELETE_SALE_RATE = "/booking/sale-rate/delete"; // xóa dữ liệu hành trình cho booking salerate
export const BK_CANCEL_SALE_RATE = "/booking/sale-rate/cancel"; // hủy booking salerate hành trình
export const BK_ROLLBACK_SALE_RATE = "/booking/sale-rate/rollback"; // rollback booking salerate hành trình
export const BK_CHUYEN_DH_SALE_RATE = "/booking/sale-rate/chuyen-dieu-hanh"; // chuyển điều hành booking salerate hành trình
export const BK_EDIT_SALE_RATE = "/booking/sale-rate/edit"; // lưu dữ liệu hành trình cho booking salerate chọn từ modal
export const BK_SAVE_SALE_RATE = "/booking/sale-rate/save"; // lưu dữ liệu hành trình cho booking salerate chọn từ modal
export const BK_OP_DA_XAC_NHAN = "/booking-op/da-xac-nhan"; // booking op đã xác nhận
export const BK_OP_CHO_XAC_NHAN = "/booking-op/cho-xac-nhan"; // booking op chờ xác nhận
export const BK_OP_HT_ACTION = "/booking-op/action"; // booking op action approve và reject
export const BK_OP_HT_EDIT = "/booking-op/edit"; // booking op edit hành trình
export const BK_OP_HT_SAVE = "/booking-op/save"; // booking op save hành trình
export const BK_OP_HT_DELETE = "/booking-op/delete"; // booking op delete hành trình
export const BK_OP_HT_CANCEL = "/booking-op/cancel"; // booking op hủy hành trình

//đầu mục api cho kế toán
export const GET_DANH_SACH_PHIEU_DIEU_CHINH = "ketoan/danhSachPhieuDieuChinh"; //lấy danh sách phiếu điều chỉnh
export const TAO_PHIEU_DIEU_CHINH = "ketoan/taoPhieuDieuChinh"; //tạo phiếu điều chỉnh
export const XOA_PHIEU = "ketoan/xoaPhieu"; //xoá phiếu thu, chi, điều chỉnh
export const CHUYEN_TRANG_THAI_PHIEU = "ketoan/updateTrangThai"; //chuyển trạng thái phiếu thu, chi, điều chỉnh
export const GET_TAI_KHOAN = "ketoan/tai-khoan"; // lấy danh sách tài khoản
export const SAVE_TAI_KHOAN = "ketoan/tai-khoan/save"; //lưu tài khoản
export const GET_DANH_SACH_LOAI_PHIEU = "ketoan/loai-phieu"; //lấy danh sách loại phiếu
export const GET_SO_QUY = "ketoan/so-quy"; //lấy danh sách sổ quỹ
export const SAVE_LoAI_PHIEU = "ketoan/loai-phieu/save"; //lưu loại phiếu
export const GET_CHI_TIET_LOAI_PHIEU = "ketoan/loai-phieu/detail"; //lấy chi tiết phiếu
export const TAO_PHIEU_THU = "ketoan/taoPhieuThu"; //tạo phiếu thu
export const TAO_PHIEU_CHI = "ketoan/taoPhieuChi"; //tạo phiếu chi
export const LAY_THONG_TIN_BK_THEO_KHACH_HANG =
	"ketoan/thongTinBookingTheoKhachHang"; //lấy danh sách thông tin theo khách hàng
export const LAY_THONG_TIN_BK_THEO_DOI_TUONG =
	"ketoan/thongTinBookingTheoDoiTuongThanhToan"; //lấy danh sách thông tin theo khách hàng
export const GET_DETAIL_PHIEU_THU = "ketoan/chiTietPhieuThu"; // lấy chi tiết phiếu thu
export const GET_DETAIL_PHIEU_CHI = "ketoan/chiTietPhieuChi"; // lấy chi tiết phiếu chi
export const GET_DANH_SACH_QUYET_TOAN = "ketoan/danhSachQuyetToanBooking"; //lấy danh sách quyết toán
export const GET_DETAIL_PHIEU_DIEU_CHINH = "ketoan/chiTietPhieuDieuChinh"; // lấy chi tiết phiếu điều chỉnh
export const DELETE_LOAI_PHIEU = "ketoan/loai-phieu/delete"; //xoá loại phiếu
export const DELETE_TAI_KHOAN = "ketoan/tai-khoan/delete"; //xoá tài khoản ở danh mục tài khoản
//đầu mục cấu hình chung
export const GET_DM_TK_CAU_HINH_CHUNG = "cau-hinh-chung/dm-tai-khoan"; //lấy cấu hình chung
export const XAC_NHAN_CAU_HINH_CHUNG = "cau-hinh-chung/xac-nhan"; //xác nhận cấu hình chung
export const CHC_THUE_MAC_DINH = "/cau-hinh-chung/thue-mac-dinh"; //lấy thuế mặc định
export const CHC_QUY_TRINH_PHE_DUYET = "/cau-hinh-chung/quy-trinh-phe-duyet"; //lấy quy trình phê duyệt
export const CHC_HAN_MUC_CONG_NO = "/cau-hinh-chung/han-muc-cong-no"; //api hạn mức công nợ
export const CHC_SO_DU_BAN_DAU = "/cau-hinh-chung/so-du-ban-dau"; //api số dư ban đầu
export const CHC_UPDATE_HIEU_LUC = "cau-hinh-chung/so-du-ban-dau/hieu-luc"; //cập nhật hiệu lực
export const CHC_TAI_KHOAN_THANH_TOAN = "/cau-hinh-chung/tai-khoan-thanh-toan"; //api tài khoản thanh toán
export const CHC_DELETE_TAI_KHOAN_THANH_TOAN =
	"/cau-hinh-chung/tai-khoan-thanh-toan/xoa-tai-khoan/"; //xóa tài khoản thanh toán
export const CHC_DELETE_LY_DO_HUY = "common/config/delete"; //api lý do hủy
export const CHC_LY_DO_HUY = "/common/getConfigs";
export const CHC_SAVE = "/common/config/save";
export const CHC_UPDATE_NHAC_VIEC_OP = "/cau-hinh-chung/nhac-viec-op";
// khách hàng
export const KH_GET_DS_KHACH_HANG = "khach-hang/getData"; //danh sách khách hàng
export const KH_GET_TT_KHACH_HANG = "khach-hang/detail"; //xác nhận cấu hình chung
export const KH_SAVE_TAI_KHOAN_THANH_TOAN = "khach-hang/tai-khoan/create"; //xác nhận cấu hình chung
export const KH_UPDATE_THONG_TIN = "khach-hang/update"; //xác nhận cấu hình chung
export const KH_CREATE_THONG_TIN = "khach-hang/create"; //xác nhận cấu hình chung
// điều hành
export const DH_GET_DS_BOOKING = "booking-op/get-data"; //lấy danh sách booking
export const DH_GET_LICH_TOUR = "booking-op/tour-calendar"; //lấy lịch tour
export const DH_GET_ALL_DICH_VU = "booking-op/dieu-hanh-op-rate";

//báo cáo
export const BC_TONG_QUAN = "bao-cao/tong-quan";
export const BC_DIEU_HANH = "bao-cao/dieu-hanh";
export const BC_KET_QUA_HDKD = "bao-cao/hoat-dong-kinh-doanh";
export const BC_DOANH_THU_BOOKING = "bao-cao/doanh-thu-booking";
export const BC_TI_LE_CHUYEN_DOI = "bao-cao/ty-le-chuyen-doi";
export const BC_TI_LE_KHACH_HANG = "bao-cao/ty-le-khach-hang";

// thông báo
export const GET_LIST_NOTIFICATIONS = "notifications"; // lấy danh sách thông báo
export const READ_NOTIFICATION = "notifications/read"; // đọc thông báo
export const READ_ALL_NOTIFICATION = "notifications/read-all"; // đọc tất cả
