// VĨNH GIA 2 – SMART KPI | Google Apps Script (gắn với 1 Google Trang tính RIÊNG TƯ) | Bản 4 (27/12/2026)
let KYC='';const DEF_PW='kpi@2026';
const RK=['Hoàn thành xuất sắc nhiệm vụ','Hoàn thành tốt nhiệm vụ','Hoàn thành nhiệm vụ','Không hoàn thành nhiệm vụ'];
const ST=['Chưa thực hiện','Đang tự đánh giá','Đã gửi phiếu','Đang được xem xét','Yêu cầu bổ sung','Đã hoàn tất'];
const ROLES=['admin','principal','vice','head','staff','council'];
const HEAD={NhanSu:['Ma','HoTen','To','ChucVu','Loai','VaiTro','HoatDong','Salt','Hash','DoiMK','Doan'],
 PhieuDG:['Ma','Nam','TrangThai','TuXepLoai','GiaiTrinh','MinhChung','XepLoaiCuoi','NhanXet','BatBuocKHT','Duoi6T','MoDen','UuDiem','HanChe','MCNhom','XepLoaiDX','NguoiDX'],
 Diem:['Ma','Nam','Nguon','MaTC','DapAn','Diem'],BieuQuyet:['Id','Ma','BiMat','TrangThai','ThanhVien','KetLuan'],
 PhieuBQ:['Id','Ma','XepLoai','Luc'],NhatKy:['Luc','Ma','HanhDong','ChiTiet']};
// [id, nhóm, tên, tối đa, kind(o|r|f), áp dụng, cấu hình, nhãn tử, nhãn mẫu]
const L4=(a,b,c,d,x=['Đầy đủ','Cơ bản','Một phần','Không thực hiện'])=>[[x[0],a],[x[1],b],[x[2],c],[x[3],d]];
const CRIT=[
['g1','A.I Phẩm chất chính trị, đạo đức, ý thức kỷ luật (15 điểm)','Chấp hành đường lối, pháp luật, nội quy',3,'o','ALL',[['Không vi phạm',3],['01 lần nhắc nhở bằng văn bản',2],['02 lần nhắc nhở',1],['≥03 lần hoặc bị kỷ luật',0]]],
['g2','A.I Phẩm chất chính trị, đạo đức, ý thức kỷ luật (15 điểm)','Đạo đức nghề nghiệp, trung thực, khách quan',3,'o','ALL',[['Không có biểu hiện vi phạm',3],['Có kết luận vi phạm',0]]],
['g3','A.I Phẩm chất chính trị, đạo đức, ý thức kỷ luật (15 điểm)','Tác phong văn minh, không tham nhũng, lãng phí',3,'o','ALL',[['Không vi phạm',3],['Có kết luận vi phạm',0]]],
['g4','A.I Phẩm chất chính trị, đạo đức, ý thức kỷ luật (15 điểm)','Đoàn kết, hỗ trợ đồng nghiệp, hoạt động tập thể',3,'o','ALL',[['Tham gia đầy đủ',3],['Vi phạm 01 lần',2],['Vi phạm 02 lần',1],['Vi phạm ≥03 lần',0]]],
['g5','A.I Phẩm chất chính trị, đạo đức, ý thức kỷ luật (15 điểm)','Chấp hành phân công, phê bình, trung thực, kê khai',3,'o','ALL',[['Chấp hành đầy đủ, trung thực',3],['Không chấp hành hoặc kê khai không trung thực',0]]],
['g6','A.II Năng lực chuyên môn, trách nhiệm, thái độ phục vụ, phối hợp (10 điểm)','Làm chủ kiến thức chuyên môn, cập nhật quy định',4,'o','ALL',[['Không sai sót do lỗi chủ quan',4],['01 sai sót',3],['02 sai sót',2],['≥03 sai sót hoặc nghiêm trọng',0]]],
['g7','A.II Năng lực chuyên môn, trách nhiệm, thái độ phục vụ, phối hợp (10 điểm)','Ứng dụng CNTT, phần mềm, chuyển đổi số',3,'o','ALL',[['Thành thạo',3],['Chưa thành thạo',2],['Không sử dụng được',0]]],
['g8','A.II Năng lực chuyên môn, trách nhiệm, thái độ phục vụ, phối hợp (10 điểm)','Thái độ chuẩn mực, tận tụy khi phục vụ',3,'o','ALL',[['Không có phản ánh có căn cứ',3],['01 phản ánh xác minh đúng',2],['02 phản ánh',1],['≥03 phản ánh',0]]],
['g9','A.III Đổi mới, sáng tạo, dám chịu trách nhiệm (5 điểm)','Đề xuất cải tiến quy trình nghiệp vụ',3,'o','ALL',[['≥01 đề xuất được áp dụng',3],['Có đề xuất chưa áp dụng',1.5],['Không có đề xuất',0]]],
['g10','A.III Đổi mới, sáng tạo, dám chịu trách nhiệm (5 điểm)','Nhận trách nhiệm sai sót, có giải pháp khắc phục',2,'o','ALL',[['Không sai sót + phòng ngừa, hoặc đã nhận và khắc phục đạt',2],['Chưa đầy đủ',1],['Có sai sót, không nhận, không khắc phục',0]]]];
// PHẦN B (70 điểm) theo Quy chế ĐGXL VC của trường (QĐ ngày 25/11/2026), Phụ lục 2 và Phụ lục 3 CV 5912/UBND-TH
// Kiểu 'r' = bậc theo tỷ lệ, 'f' = điểm tối đa × tỷ lệ: hệ thống TỰ QUY ĐỔI từ nhiệm vụ đã duyệt, không nhập tay
// [id, nhóm, tên, tối đa, kiểu, phạm vi, cấu hình, nhãn tử số, nhãn mẫu số, cách tính]
const T15=[[1,15],[0.9,12],[0.8,9],[0,0]];
const PL2=[
['b11','B.1 Số lượng công việc (25 điểm)','Hoàn thành chỉ tiêu, sản phẩm định kỳ được giao theo kế hoạch',15,'r','B',T15,'sản phẩm nghiệm thu','sản phẩm được giao','Tỷ lệ = sản phẩm nghiệm thu / sản phẩm được giao. 100%: 15đ; 90–<100%: 12đ; 80–<90%: 9đ; <80%: 0đ'],
['b12','B.1 Số lượng công việc (25 điểm)','Xử lý công việc phát sinh, đột xuất do cấp có thẩm quyền giao thêm',10,'r','B',[[1,10],[0.8,7],[0,0]],'việc phát sinh đúng hạn','việc phát sinh được giao','100% đúng hạn: 10đ; 80–<100%: 7đ; <80%: 0đ. Không có việc phát sinh thì tính đạt 100%'],
['b21','B.2 Chất lượng công việc (25 điểm)','Hồ sơ, sản phẩm đúng quy trình, chính xác, không phải sửa nhiều lần',15,'r','B',[[1,15],[0.9,12],[0.8,9],[0.7,5],[0,0]],'sản phẩm đạt','sản phẩm được nghiệm thu','100%: 15đ; 90–<100%: 12đ; 80–<90%: 9đ; 70–<80%: 5đ; <70%: 0đ'],
['b22','B.2 Chất lượng công việc (25 điểm)','Hiệu quả thực tế, mức độ hài lòng của đồng nghiệp, đối tượng thụ hưởng',10,'o','B',[['Tỷ lệ hài lòng từ 90% trở lên',10],['Tỷ lệ hài lòng 70–<90%',7],['Tỷ lệ hài lòng dưới 70%',4]],'','','Không tiếp dân, khách hàng thì dùng kết quả đánh giá của đồng nghiệp, cấp trên'],
['b31','B.3 Tiến độ công việc (20 điểm)','Hoàn thành công việc đúng thời hạn',15,'r','B',T15,'việc đúng hạn','việc đã đến hạn','Tỷ lệ = việc đúng hạn / tổng số việc. 100%: 15đ; 90–<100%: 12đ; 80–<90%: 9đ; <80%: 0đ. Gia hạn được phê duyệt không bị coi là trễ'],
['b32','B.3 Tiến độ công việc (20 điểm)','Hoàn thành vượt tiến độ mà vẫn bảo đảm chất lượng',5,'r','B',[[0.3,5],[0.1,3],[0,0]],'nhiệm vụ vượt tiến độ, đạt chất lượng','nhiệm vụ được giao','≥30%: 5đ; 10–<30%: 3đ; <10%: 0đ. Việc trễ hạn hoặc không đạt chất lượng không được tính']];
const L3=[['Đầy đủ',3],['Cơ bản',2],['Một phần',1],['Không thực hiện',0]],L2=[['Đầy đủ',2],['Cơ bản',1.5],['Một phần',1],['Không thực hiện',0]];
const PL3=[
['m11','B.I Kết quả nhiệm vụ cá nhân (25 điểm)','Hoàn thành nhiệm vụ cá nhân được giao theo chức trách quản lý',8,'f','B',null,'trọng số nhiệm vụ hoàn thành','tổng trọng số được giao','Điểm = 8 × tỷ lệ (không vượt 100%)'],
['m12','B.I Kết quả nhiệm vụ cá nhân (25 điểm)','Chất lượng tham mưu, quyết định, xử lý công việc, giải quyết vấn đề',8,'f','B',null,'nhiệm vụ đạt chất lượng','nhiệm vụ được nghiệm thu','Điểm = 8 × tỷ lệ; bằng chứng nghiệm thu là căn cứ chính'],
['m13','B.I Kết quả nhiệm vụ cá nhân (25 điểm)','Hoàn thành đúng thời hạn, chủ động xử lý nhiệm vụ phát sinh',6,'f','B',null,'nhiệm vụ đúng hạn','nhiệm vụ có thời hạn','Điểm = 6 × tỷ lệ; gia hạn được phê duyệt không bị coi là trễ hạn'],
['m14','B.I Kết quả nhiệm vụ cá nhân (25 điểm)','Theo dõi, kiểm tra, báo cáo, chịu trách nhiệm về công việc phụ trách',3,'o','B',[['Đầy đủ, kịp thời',3],['Còn thiếu sót nhỏ',2],['Thực hiện không đầy đủ',1],['Không theo dõi, kiểm tra, báo cáo',0]]],
['m21','B.II Kết quả của đơn vị, lĩnh vực phụ trách (25 điểm)','Hoàn thành kế hoạch, chỉ tiêu, nhiệm vụ của đơn vị hoặc lĩnh vực',10,'f','B',null,'nhiệm vụ hoàn thành (đơn vị)','nhiệm vụ được giao (đơn vị)','Điểm = 10 × tỷ lệ, tính trên nhiệm vụ đã duyệt của viên chức thuộc phạm vi phụ trách'],
['m22','B.II Kết quả của đơn vị, lĩnh vực phụ trách (25 điểm)','Chất lượng sản phẩm, kết quả chuyên môn thuộc phạm vi phụ trách',7,'f','B',null,'sản phẩm đạt (đơn vị)','sản phẩm được nghiệm thu (đơn vị)','Điểm = 7 × tỷ lệ'],
['m23','B.II Kết quả của đơn vị, lĩnh vực phụ trách (25 điểm)','Tiến độ thực hiện nhiệm vụ của đơn vị, bộ phận',4,'f','B',null,'nhiệm vụ đúng hạn (đơn vị)','nhiệm vụ có thời hạn (đơn vị)','Điểm = 4 × tỷ lệ'],
['m24','B.II Kết quả của đơn vị, lĩnh vực phụ trách (25 điểm)','Hiệu quả sử dụng nhân lực, tài chính, tài sản được giao',4,'o','B',[['Đầy đủ: hiệu quả, đúng mục đích, không lãng phí',4],['Cơ bản: đúng mục đích, hiệu quả chưa cao',3],['Một phần: có hạn chế',2],['Không thực hiện: sai mục đích, lãng phí, thất thoát',0]]],
['m31','B.III Năng lực tổ chức, điều hành (12 điểm)','Cụ thể hóa mục tiêu, kế hoạch thành nhiệm vụ, chỉ tiêu, trách nhiệm rõ ràng',3,'o','B',L3],
['m32','B.III Năng lực tổ chức, điều hành (12 điểm)','Phân công, phân nhiệm phù hợp vị trí việc làm và năng lực',3,'o','B',L3],
['m33','B.III Năng lực tổ chức, điều hành (12 điểm)','Theo dõi, kiểm tra, đôn đốc, phát hiện sớm và xử lý vướng mắc',3,'o','B',L3],
['m34','B.III Năng lực tổ chức, điều hành (12 điểm)','Đổi mới phương pháp quản lý, cải tiến quy trình, quản trị rủi ro',3,'o','B',L3],
['m41','B.IV Năng lực tập hợp, đoàn kết (8 điểm)','Xây dựng môi trường làm việc đoàn kết, dân chủ, chuyên nghiệp',3,'o','B',L3],
['m42','B.IV Năng lực tập hợp, đoàn kết (8 điểm)','Tiếp nhận, giải quyết kịp thời khó khăn, kiến nghị thuộc thẩm quyền',2,'o','B',L2],
['m43','B.IV Năng lực tập hợp, đoàn kết (8 điểm)','Phát triển năng lực đội ngũ, khuyến khích sáng kiến',2,'o','B',L2],
['m44','B.IV Năng lực tập hợp, đoàn kết (8 điểm)','Phòng ngừa, xử lý mâu thuẫn; duy trì kỷ luật, kỷ cương',1,'o','B',[['Đầy đủ',1],['Không thực hiện',0]]]];

// ---------- Điểm vào ----------
function doGet(){return ContentService.createTextOutput('SMART KPI Vĩnh Gia 2 – máy chủ đang hoạt động.')}
function doPost(e){let out;try{const b=JSON.parse(e.postData.contents);out=api(b.tok,b.act,b.p||{})}catch(err){out=JSON.stringify({err:'Yêu cầu không hợp lệ'})}
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON)}
// Chạy 1 lần để tạo các trang tính, các kỳ đánh giá và tài khoản quản trị đầu tiên (mật khẩu mặc định)
function setup(){Object.keys(HEAD).forEach(sh);sh('KyDG');sh('CongViec');ensureKy();ensureDanhMuc();if(!rows('NhanSu').length)add('NhanSu',{Ma:'ADMIN',HoTen:'Quản trị hệ thống',To:'Tổ Văn phòng',ChucVu:'Quản trị',Loai:'KQL',VaiTro:'admin',HoatDong:'TRUE'})}

// ---------- Trang tính (có bộ nhớ đệm cho danh mục ít thay đổi) ----------
const _hd={};
function sh(n){const ss=SpreadsheetApp.getActive();let s=ss.getSheetByName(n);
  if(!s){s=ss.insertSheet(n);s.getRange(1,1,s.getMaxRows(),s.getMaxColumns()).setNumberFormat('@');s.appendRow(HEAD[n]);_hd[n]=1}
  else if(!_hd[n]&&HEAD[n]){_hd[n]=1;const w=s.getLastColumn(),h=w?s.getRange(1,1,1,w).getValues()[0]:[],miss=HEAD[n].filter(k=>h.indexOf(k)<0);   // tự bổ sung cột mới vào trang tính cũ
    if(miss.length)s.getRange(1,w+1,1,miss.length).setValues([miss])}
  return s}
const prop=PropertiesService.getScriptProperties(), cache=CacheService.getScriptCache();
// ===== Bộ nhớ đệm trang tính (CacheService, 6 giờ) =====
// Mỗi trang tính được lưu gọn {cột, giá trị} thành các khối ≤ 90 KB. Ghi qua ứng dụng thì bộ đệm được CẬP NHẬT NGAY (không xóa),
// nên người đăng nhập tiếp theo không phải chờ đọc lại Google Trang tính. Sửa tay trong Trang tính: chạy hàm lamMoiBoNho().
let _rc={},_meta={},_hr={},_dirty={},_mem={};
const TX=['CongViec','PhieuDG','Diem','BieuQuyet','PhieuBQ','CauHinhKPI'], SHARED=['NhanSu','KyDG','ViTri','NhomKPI','CanCu','QuyTacTrung','ThangMuc'].concat(TX);
const CK=n=>'S4_'+n, WK=n=>'W4_'+n, TTL=21600;
// Mỗi yêu cầu bắt đầu từ trạng thái sạch
function reset(){_rc={};_meta={};_dirty={};_mem={};KYC='';_dk=null;_dm=null;_td='';[_lk,_ef,_ix].forEach(o=>Object.keys(o).forEach(k=>delete o[k]))}
// Một lượt gọi: thông tin khối của mọi trang tính + phiên bản dữ liệu + khóa ký phiên
function loadMeta(){try{const m=cache.getAll(SHARED.map(n=>CK(n)+'_n').concat(['VER','SEC','MIG']));SHARED.forEach(n=>{try{const j=m[CK(n)+'_n'];if(j)_meta[n]=JSON.parse(j)}catch(e){}});
  _mem={VER:m.VER||'0',SEC:m.SEC||'',MIG:m.MIG||''}}catch(e){_mem={VER:'0'}}}
function loadLists(names){const L=names.filter(n=>!_rc[n]&&_meta[n]),need=[];L.forEach(n=>{for(let i=0;i<_meta[n].c;i++)need.push(CK(n)+'_'+_meta[n].t+'_'+i)});if(!need.length)return;
  try{const P=cache.getAll(need);L.forEach(n=>{const m=_meta[n];let j='';for(let i=0;i<m.c;i++){const x=P[CK(n)+'_'+m.t+'_'+i];if(x==null)return;j+=x}
    try{const d=JSON.parse(j);_rc[n]=d.v.map(a=>{const o={_r:a[0]};d.h.forEach((k,q)=>o[k]=a[q+1]);return o});if(HEAD[n]&&m.w==HEAD[n].length){_hr[n]=d.h;_hd[n]=1}}catch(e){}})}catch(e){}}
function cachePutList(n,list){try{const h=hdr(n),j=JSON.stringify({h,v:list.map(o=>[o._r].concat(h.map(k=>o[k]===undefined?'':o[k])))}),S=90000,o={},t=Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);let c=0;
  for(let i=0;i<j.length;i+=S)o[CK(n)+'_'+t+'_'+(c++)]=j.slice(i,i+S);
  if(c>40){cache.remove(CK(n)+'_n');return}cache.putAll(o,TTL);_meta[n]={c,t,w:(HEAD[n]||[]).length,at:Date.now()};cache.put(CK(n)+'_n',JSON.stringify(_meta[n]),TTL)}catch(e){}}
function readSheet(n){const v=sh(n).getDataRange().getValues(),h=v[0].map(String);_hr[n]=h;return v.slice(1).map((r,i)=>{const o={_r:i+2};h.forEach((k,j)=>o[k]=r[j] instanceof Date?ymd(r[j]):r[j]);return o})}   // ô ngày -> chuỗi yyyy-MM-dd
// Đọc trang tính rồi lưu bộ đệm; nếu trong lúc đọc có người ghi thì không lưu (tránh lưu số liệu cũ)
function fill(n){const w=cache.get(WK(n)),list=readSheet(n);if(cache.get(WK(n))===w)cachePutList(n,list);return list}
// raw: dùng để ĐỌC (không sao chép, nhanh). rows: bản sao, dùng khi cần sửa rồi ghi lại
function raw(n){if(!_rc[n]){const S=SHARED.includes(n);if(S){if(!_mem.VER)loadMeta();loadLists([n])}if(!_rc[n])_rc[n]=S?fill(n):readSheet(n)}return _rc[n]}
const rows=n=>raw(n).map(o=>Object.assign({},o));
function preload(){if(!_mem.VER)loadMeta();loadLists(SHARED)}
function drop(n){delete _rc[n];delete _dirty[n];delete _meta[n];if(SHARED.includes(n)){try{cache.remove(CK(n)+'_n');cache.put(WK(n),String(Math.random()),TTL)}catch(e){}}}
// Trước lần ghi đầu tiên của một yêu cầu: tạm bỏ bộ đệm cũ; cuối yêu cầu ghi lại bộ đệm mới (flush)
function touch(n){Object.keys(_ix).forEach(k=>delete _ix[k]);if(!SHARED.includes(n)||_dirty[n])return;_dirty[n]=1;try{cache.remove(CK(n)+'_n');cache.put(WK(n),String(Math.random()),TTL)}catch(e){}}
function flush(){Object.keys(_dirty).forEach(n=>{delete _dirty[n];if(_rc[n]){try{cache.put(WK(n),String(Math.random()),TTL)}catch(e){}cachePutList(n,_rc[n])}})}
// CHẠY TAY sau khi sửa trực tiếp dữ liệu trong Google Trang tính, để ứng dụng đọc lại ngay
function lamMoiBoNho(){reset();_hr={};Object.keys(_hd).forEach(k=>delete _hd[k]);SHARED.forEach(n=>{_rc[n]=readSheet(n);cachePutList(n,_rc[n])});bump();Logger.log('Đã làm mới bộ nhớ đệm '+SHARED.length+' trang tính.')}
// Giữ nóng: chạy tự động 5 phút/lần (5h–23h, mọi ngày) để đăng nhập không phải chờ đọc trang tính
function giuNong(){const h=+Utilities.formatDate(new Date(),'Asia/Ho_Chi_Minh','H');if(h<5||h>=23)return;reset();loadMeta();loadLists(SHARED);
  SHARED.forEach(n=>{if(!_rc[n])_rc[n]=fill(n);else if(Date.now()-(+(_meta[n]||{}).at||0)>10800000){const L=LockService.getScriptLock();if(L.tryLock(3000)){try{delete _rc[n];_rc[n]=fill(n)}finally{L.releaseLock()}}}})}
// CHẠY TAY 1 LẦN: bật lịch giữ nóng tự động
function batGiuNong(){ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()=='giuNong').forEach(t=>ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('giuNong').timeBased().everyMinutes(5).create();giuNong();Logger.log('Đã bật giữ nóng: 5 phút/lần, 5h–23h, mọi ngày.')}
// Ghi theo TÊN CỘT thực tế của trang tính (không theo vị trí), nên trang tính cũ có thứ tự cột khác vẫn ghi đúng
function hdr(n){if(!_hr[n]){const s=sh(n),w=s.getLastColumn();_hr[n]=w?s.getRange(1,1,1,w).getValues()[0].map(String):HEAD[n]}return _hr[n]}
const rowOf=(n,o)=>hdr(n).map(k=>o[k]===undefined||o[k]===null?'':o[k]);
const objOf=(n,r,v)=>{const o={_r:r};hdr(n).forEach((k,j)=>o[k]=v[j]);return o};
const put=(n,r,o)=>putMany(n,[[r,o]]);
// Ghi nhiều dòng một lượt: các dòng liền nhau gộp thành một lần ghi
function putMany(n,L){if(!L.length)return;if(SHARED.includes(n))raw(n);touch(n);const s=sh(n),A=L.map(([r,o])=>[r,rowOf(n,o)]).sort((a,b)=>a[0]-b[0]);
  for(let i=0;i<A.length;){let j=i+1;while(j<A.length&&A[j][0]==A[j-1][0]+1)j++;s.getRange(A[i][0],1,j-i,A[i][1].length).setValues(A.slice(i,j).map(x=>x[1]));i=j}
  if(_rc[n]){const M=new Map(A.map(x=>[x[0],x[1]]));_rc[n]=_rc[n].map(o=>M.has(o._r)?objOf(n,o._r,M.get(o._r)):o)}}
const add=(n,o)=>addMany(n,[o]);
function addMany(n,L){if(!L.length)return;const S=SHARED.includes(n);if(S)raw(n);touch(n);const s=sh(n),V=L.map(o=>rowOf(n,o));
  if(!S){V.forEach(v=>s.appendRow(v));delete _rc[n];return}
  const r0=s.getLastRow()+1,mx=s.getMaxRows();if(r0+V.length-1>mx)s.insertRowsAfter(mx,r0+V.length-1-mx+200);
  s.getRange(r0,1,V.length,V[0].length).setValues(V);V.forEach((v,i)=>_rc[n].push(objOf(n,r0+i,v)))}
function delRow(n,r){raw(n);touch(n);sh(n).deleteRow(r);_rc[n]=_rc[n].filter(o=>o._r!=r).map(o=>o._r>r?Object.assign({},o,{_r:o._r-1}):o)}
const lg=(ma,a,d)=>add('NhatKy',{Luc:new Date().toLocaleString('vi-VN'),Ma:ma,HanhDong:a,ChiTiet:d||''});
const on=u=>String(u.HoatDong).toUpperCase()!=='FALSE';
let _tz='';const TZ=()=>_tz||(_tz=SpreadsheetApp.getActive().getSpreadsheetTimeZone()||'Asia/Ho_Chi_Minh');
const ymd=v=>v instanceof Date?(isNaN(v)?'':Utilities.formatDate(v,TZ(),'yyyy-MM-dd')):String(v||'').slice(0,10);
// ---------- Xác thực ----------
const hash=(s,salt)=>Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,salt+s));
// Phiên đăng nhập có chữ ký, không phụ thuộc bộ nhớ tạm: mở lại ứng dụng không phải đăng nhập lại.
// Đổi mật khẩu hoặc được cấp lại mật khẩu thì mọi phiên cũ tự mất hiệu lực (chữ ký gắn với mật khẩu hiện tại).
function sec(){if(_mem.SEC)return _mem.SEC;let k=prop.getProperty('SEC');if(!k){k=Utilities.getUuid()+Utilities.getUuid();prop.setProperty('SEC',k)}_mem.SEC=k;try{cache.put('SEC',k,TTL)}catch(e){}return k}
const sign=(ma,exp,u)=>Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature([ma,exp,u.Hash||''].join('~'),sec()));
const mkTok=(u,nho)=>{const exp=(Date.now()+(nho?30*864e5:12*36e5)).toString(36);return u.Ma+'~'+exp+'~'+sign(u.Ma,exp,u)};
function ofTok(tok){const a=String(tok||'').split('~');if(a.length!=3||!(parseInt(a[1],36)>Date.now()))return null;const u=raw('NhanSu').find(x=>x.Ma==a[0]);return u&&on(u)&&sign(a[0],a[1],u)===a[2]?Object.assign({},u):null}
function login(p){preload();
  const ma=String(p.ma||'').trim(),k='f_'+ma,sai=+cache.get(k)||0; if(sai>=5) throw new Error('Đăng nhập sai quá nhiều lần, thử lại sau 10 phút');
  let u=raw('NhanSu').find(x=>String(x.Ma).toUpperCase()==ma.toUpperCase());
  const ok=u&&on(u)&&(u.Hash?hash(p.pw,u.Salt)==u.Hash:p.pw==DEF_PW);
  if(!ok){cache.put(k,String(sai+1),600);lg(ma,'Đăng nhập sai');throw new Error('Sai mã hoặc mật khẩu')}
  nangCap();ensureKy();ensureDanhMuc();u=emp(u.Ma);
  const must=!u.Hash||String(u.DoiMK).toUpperCase()==='TRUE';let home=null;
  if(!must){try{KYC=defKy();home=H.home(u)}catch(e){}}   // trả luôn dữ liệu Trang chủ: đăng nhập xong hiện ngay, đỡ một lượt gọi
  flush();return {tok:mkTok(u,p.nho),must,me:pub(u),ky:kyInfo(),home}}
// Nhóm đối tượng suy ra từ chức vụ: giáo viên là giáo viên; tổ trưởng là quản lý một phần kiêm giáo viên/nhân viên
const GRP={QL:'Cán bộ quản lý, lãnh đạo trường',GVTT:'Giáo viên kiêm tổ trưởng (quản lý một phần)',GV:'Giáo viên',NVTT:'Nhân viên kiêm tổ trưởng (quản lý một phần)',NV:'Nhân viên',NLD:'Người lao động (hợp đồng)'};
function grp(t){const c=String(t.ChucVu||''),tt=t.VaiTro=='head'||/tổ trưởng|tổ phó/i.test(c);
  if(t.Loai=='QL'||['principal','vice'].includes(t.VaiTro))return 'QL';
  if(/giáo viên/i.test(c))return tt?'GVTT':'GV';
  if(/bảo vệ|tạp vụ|vệ sinh|lao công|phục vụ|hợp đồng/i.test(c))return 'NLD';
  return tt?'NVTT':'NV'}
const pub=u=>{const g=grp(u);return {Ma:u.Ma,HoTen:u.HoTen,To:u.To,ChucVu:u.ChucVu,Loai:u.Loai,VaiTro:u.VaiTro,Doan:u.Doan||'',Gr:g,Nhom:GRP[g]}};
function changePw(u,p){if(String(p.nw||'').length<6||p.nw==DEF_PW)throw new Error('Mật khẩu mới tối thiểu 6 ký tự và khác mật khẩu mặc định');
  if(u.Hash?hash(p.old,u.Salt)!=u.Hash:p.old!=DEF_PW)throw new Error('Mật khẩu cũ không đúng');
  const s=Utilities.getUuid();Object.assign(u,{Salt:s,Hash:hash(p.nw,s),DoiMK:'FALSE'});put('NhanSu',u._r,u);lg(u.Ma,'Đổi mật khẩu');return {ok:1,tok:mkTok(u,p.nho)}}
// Cấp lại mật khẩu mặc định: một người (ma), nhiều người (mas) hoặc toàn bộ (all + xác nhận RESET); không áp dụng cho chính người đang đăng nhập
function resetMany(u,ok){const s=sh('NhanSu'),v=s.getDataRange().getValues(),h=v[0],iM=h.indexOf('Ma'),iS=h.indexOf('Salt'),iH=h.indexOf('Hash'),iD=h.indexOf('DoiMK'),done=[];
  for(let r=1;r<v.length;r++){const m=String(v[r][iM]).trim();if(!m||m==u.Ma||!ok(m))continue;v[r][iS]='';v[r][iH]='';v[r][iD]='TRUE';done.push(m)}
  if(done.length)s.getRange(1,1,v.length,h.length).setValues(v);drop('NhanSu');return done}   // mật khẩu đổi nên mọi phiên đang mở của người được cấp lại tự mất hiệu lực
function resetPw(u,p){need(u.VaiTro=='admin');let done;
  if(p.all){if(p.confirm!=='RESET')throw new Error('Gõ RESET để xác nhận cấp lại mật khẩu cho toàn bộ tài khoản');done=resetMany(u,()=>true)}
  else{const L=(p.mas||[p.ma]).map(x=>String(x||'').trim()).filter(Boolean);if(!L.length)throw new Error('Chưa chọn tài khoản');if(L.includes(u.Ma))throw new Error('Không cấp lại mật khẩu cho tài khoản đang đăng nhập; hãy dùng chức năng Đổi mật khẩu');done=resetMany(u,m=>L.includes(m))}
  if(!done.length)throw new Error('Không tìm thấy tài khoản');lg(u.Ma,'Cấp lại mật khẩu mặc định',p.all?'TOÀN BỘ ('+done.length+' tài khoản)':done.join(', '));return {ok:1,n:done.length}}
// ---------- Phân quyền ----------
function need(c){if(!c)throw new Error('Không đủ thẩm quyền')}
const mgmt=u=>['admin','principal','vice'].includes(u.VaiTro);
const canView=(u,t)=>mgmt(u)||u.Ma==t.Ma||(u.VaiTro=='head'&&u.To==t.To);
// Không ai được chấm/xếp loại cho chính mình
// Phân công thẩm quyền đánh giá tiến độ, chất lượng: Hiệu trưởng -> Phó Hiệu trưởng (và toàn trường); Phó Hiệu trưởng -> tổ trưởng; tổ trưởng -> thành viên trong tổ
const canReview=(u,t)=>u.Ma!=t.Ma&&(u.VaiTro=='principal'||(u.VaiTro=='vice'&&t.VaiTro=='head')||(u.VaiTro=='head'&&u.To==t.To&&['staff','council'].includes(t.VaiTro)));
// Quy chế Điều 10: Hiệu trưởng quyết định xếp loại; tổ trưởng theo dõi, chấm và đề xuất
const canFinal=(u,t)=>u.Ma!=t.Ma&&u.VaiTro=='principal';   // quản trị hệ thống không duyệt, chấm, xếp loại
const _lk={};const locked=()=>{if(_lk[KYC]===undefined){const k=kyRow();_lk[KYC]=!!k&&khoaKy(k)}return _lk[KYC]};
const khoaKy=k=>String(k.Khoa).toUpperCase()=='TRUE';
// Các mốc thời gian của mỗi kỳ (sửa được trong Quản trị → Kỳ và hạn nộp):
//  - đăng ký nhiệm vụ: mặc định đến ngày 05 của tháng đầu kỳ (MoDK → HanDK), quá hạn tự khóa
//  - nộp sản phẩm, tự đánh giá và người có thẩm quyền đánh giá: mặc định hoàn thành ngày 05 của tháng liền kề sau kỳ (HanTuDG, HanDuyet)
// Quá hạn hệ thống tự khóa; quản trị mở lại cho từng người (cột MoDen của PhieuDG)
const d05=s=>{let y=+String(s).slice(0,4),m=+String(s).slice(5,7)+1;if(m>12){m=1;y++}return y+'-'+String(m).padStart(2,'0')+'-05'};
const kdf=k=>KYDEF.find(a=>a[0]==k.Id)||[];
const moDK=k=>ymd(k.MoDK), hanDK=k=>ymd(k.HanDK)||kdf(k)[6]||ymd(k.TuNgay).slice(0,8)+'05', moDG=k=>ymd(k.MoDG);
const hanTu=k=>ymd(k.HanTuDG)||d05(ymd(k.DenNgay));
const hanDuyet=k=>ymd(k.HanDuyet)||hanTu(k);
const vnD=s=>s?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'';
const _ix={};   // chỉ mục tra nhanh theo mã người trong kỳ đang xét
function pdg(ma){const k='P'+KYC;if(!_ix[k]){const m={};raw('PhieuDG').forEach(x=>{if(x.Nam==KYC&&!m[x.Ma])m[x.Ma]=x});_ix[k]=m}return _ix[k][ma]}
function moDen(ma){const p=pdg(ma);return p?ymd(p.MoDen):''}
const unl=ma=>{const m=moDen(ma);return !!m&&today()<=m};
const selfOpen=ma=>{const k=kyRow();return !!k&&!locked()&&(today()<=hanTu(k)||unl(ma))};
const revOpen=ma=>{const k=kyRow();return !!k&&!locked()&&(today()<=hanDuyet(k)||unl(ma))};
const regOpen=ma=>{const k=kyRow(),d=today();return !!k&&!locked()&&((d<=hanDK(k)&&(!moDK(k)||d>=moDK(k)))||unl(ma))};
// Đăng ký, sửa, trình nhiệm vụ: chỉ trong thời gian đăng ký. Nhiệm vụ bị trả lại (có lý do) vẫn sửa, trình lại được đến hết hạn tự đánh giá
function needReg(u,t){need(u.Ma==t.Ma||canReview(u,t));if(locked())throw new Error('Kỳ này đã khóa');if(regOpen(t.Ma))return;const k=kyRow();if(!k)throw new Error('Không tìm thấy kỳ đánh giá');
  if(moDK(k)&&today()<moDK(k))throw new Error('Chưa đến thời gian đăng ký nhiệm vụ của kỳ này (mở từ ngày '+vnD(moDK(k))+')');
  throw new Error('Đã hết hạn đăng ký nhiệm vụ ('+vnD(hanDK(k))+'). Hệ thống đã tự khóa, đề nghị quản trị mở lại.')}
function needOpen(ok,rev){if(locked())throw new Error('Kỳ này đã khóa');if(ok)return;const k=kyRow()||{};
  throw new Error('Đã quá hạn '+(rev?'phê duyệt kết quả ('+vnD(hanDuyet(k))+')':'cập nhật sản phẩm, tự đánh giá ('+vnD(hanTu(k))+')')+'. Hệ thống đã tự khóa, đề nghị quản trị mở lại.')}
const winOf=ma=>{const k=kyRow()||{};return {self:selfOpen(ma),rev:revOpen(ma),dk:regOpen(ma),mdk:k.Id?moDK(k):'',hdk:k.Id?hanDK(k):'',mdg:k.Id?moDG(k):'',ht:k.Id?hanTu(k):'',hd:k.Id?hanDuyet(k):'',mo:moDen(ma),lk:locked()}};
const nsrc=v=>v=='off'?'official':v;   // dữ liệu cũ lưu nhầm 'off'
// ---------- Tính điểm ----------
const CRIT_ALL=CRIT.filter(c=>c[5]=='ALL');
function pts(c,a){if(!a)return 0;if(c[4]=='k'){const l=c[6][+a.i];return a.i===''||a.i==null||!l?0:Math.round(c[3]*l[1]*100)/100}
  if(c[4]=='o')return a.i===''||a.i==null?0:(c[6][+a.i]||[0,0])[1];
  const n=+a.n,d=+a.d;if(!(d>0)||!(n>=0))return 0;const r=n/d;
  if(c[4]=='f')return Math.round(c[3]*Math.min(1,r)*100)/100;for(const [t,p] of c[6])if(r+1e-9>=t)return p;return 0}
function scores(ma,src){const o={};raw('Diem').filter(x=>x.Ma==ma&&x.Nam==KYC&&nsrc(x.Nguon)==src).forEach(x=>o[x.MaTC]=JSON.parse(x.DapAn));return o}
const total=(cs,a)=>Math.round(cs.reduce((s,c)=>s+pts(c,a[c[0]]),0)*100)/100;
function phieu(ma,xem){let p=raw('PhieuDG').find(x=>x.Ma==ma&&x.Nam==KYC);if(!p){if(xem)return {Ma:ma,Nam:KYC,TrangThai:ST[0]};if(!KYC)throw new Error('Chưa chọn kỳ đánh giá');add('PhieuDG',{Ma:ma,Nam:KYC,TrangThai:ST[0]});p=raw('PhieuDG').find(x=>x.Ma==ma&&x.Nam==KYC)}return Object.assign({},p)}
const emp=ma=>{const t=raw('NhanSu').find(x=>x.Ma==ma&&on(x));if(!t)throw new Error('Không tìm thấy viên chức');return Object.assign({},t)};
const evalable=t=>on(t)&&t.VaiTro!='admin';   // quản trị hệ thống không phải đối tượng chấm
// ---------- API ----------
function api(tok,act,p){p=p||{};try{reset();
  if(act=='ping'){try{preload();SHARED.forEach(raw)}catch(e){}return JSON.stringify({ok:1})}   // trang vừa mở: nạp sẵn bộ đệm trong lúc người dùng gõ mật khẩu
  if(act=='login')return JSON.stringify(login(p));
  if(act=='logout')return JSON.stringify({ok:1});
  loadMeta();const v0=_mem.VER;let u=ofTok(tok);if(!u)return JSON.stringify({err:'EXPIRED'});
  if(!H[act])throw new Error('Thao tác không hợp lệ');
  KYC=String(p.ky||'')||defKy();
  if(act=='upload')return JSON.stringify(H.upload(u,p));
  if(READ.includes(act)){   // thao tác chỉ đọc: không khóa; dùng lại kết quả nếu dữ liệu chưa đổi
    const key='A'+Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5,[v0,today(),u.Ma,KYC,act,JSON.stringify(p)].join('|')));
    const c=cache.get(key);if(c)return c;preload();const out=JSON.stringify(H[act](u,p));if(Object.keys(_dirty).length){flush()}if(out.length<95000){try{cache.put(key,out,600)}catch(e){}}return out}
  const L=LockService.getScriptLock();L.waitLock(20000);
  try{if((cache.get('VER')||'0')!==v0){reset();loadMeta();KYC=String(p.ky||'')||defKy();u=emp(u.Ma)}   // có người vừa ghi trong lúc chờ: đọc lại dữ liệu mới nhất
    preload();let own='';if(SYNC.includes(act)){own=p.ma||((raw('CongViec').find(x=>x.Id==p.id&&x.Ky==KYC)||{}).Ma)||''}
    const out=JSON.stringify(H[act](u,p));if(own)syncFor(own);return out}finally{flush();bump();L.releaseLock()}
}catch(e){return JSON.stringify({err:e.message})}}
const bump=()=>{try{cache.put('VER',String(Date.now())+Math.floor(Math.random()*99),TTL)}catch(e){}};
// Nhiệm vụ thay đổi -> tự cập nhật điểm Phần B đã lưu của người thực hiện và của tổ trưởng/HT/PHT phụ trách
const SYNC=['cvAct','cvSave','cvGiao','cvAdd','cvMau','cvKT'];
function syncFor(ma){const t=rows('NhanSu').find(x=>x.Ma==ma);if(!t)return;
  const L=[t].concat(rows('NhanSu').filter(x=>evalable(x)&&x.Ma!=ma&&isQL(x)&&(['principal','vice'].includes(x.VaiTro)||x.To==t.To)));L.forEach(x=>{try{syncAuto(x)}catch(e){}})}
function syncAuto(t){if(!evalable(t))return;const p=phieu(t.Ma,1);if(p.TrangThai==ST[5])return;const cs=critOf(t),D=raw('Diem').filter(x=>x.Ma==t.Ma&&x.Nam==KYC),PU=[],AD=[];
  [['self','self'],['official','off']].forEach(([S,m])=>{const ex={};D.filter(x=>nsrc(x.Nguon)==S).forEach(x=>ex[x.MaTC]=x);
    if(S=='self'&&![ST[0],ST[1],ST[4]].includes(p.TrangThai))return;if(S=='official'&&!Object.keys(ex).length)return;
    const au=bAuto(t,m);cs.forEach(c=>{const a=au[c[0]];if(!a)return;const o={Ma:t.Ma,Nam:KYC,Nguon:S,MaTC:c[0],DapAn:JSON.stringify(a),Diem:pts(c,a)};
      if(ex[c[0]]){if(ex[c[0]].DapAn!==o.DapAn)PU.push([ex[c[0]]._r,o])}else AD.push(o)})});putMany('Diem',PU);addMany('Diem',AD)}
const READ=['nam','list','get','summary','log','bqList','nsList','dm','cfList','cfGet','ky','cvList','me','dash','inbox','home'];
const H={
 changePw,resetPw,
 list(u){const PH={},DG={};raw('PhieuDG').filter(x=>x.Nam==KYC).forEach(x=>PH[x.Ma]=x);
   raw('Diem').filter(x=>x.Nam==KYC).forEach(x=>{const k=x.Ma+'|'+nsrc(x.Nguon);(DG[k]=DG[k]||{})[x.MaTC]=JSON.parse(x.DapAn)});
   return raw('NhanSu').filter(t=>evalable(t)&&canView(u,t)).map(t=>{const p=PH[t.Ma]||{TrangThai:ST[0]},cs=critOf(t),fin=p.TrangThai==ST[5];
     const so=(canReview(u,t)||mgmt(u)||(u.Ma==t.Ma&&fin))?total(cs,DG[t.Ma+'|official']||{}):null;
     return Object.assign(pub(t),{st:p.TrangThai,self:total(cs,DG[t.Ma+'|self']||{}),off:so,fin:p.XepLoaiCuoi,dx:so!=null&&u.Ma!=t.Ma?dxTen(p):'',cxl:PL(u)&&u.Ma!=t.Ma&&coDX(p),no6:p.Duoi6T=='TRUE'})})},
 get(u,{ma}){const t=emp(ma);need(canView(u,t));if(t.VaiTro=='admin')throw new Error('Tài khoản quản trị không thuộc diện đánh giá');
   const p=phieu(ma,1),cs=critOf(t),fin=p.TrangThai==ST[5],own=u.Ma==ma,w=winOf(ma);
   const seeOff=canReview(u,t)||mgmt(u)||(own&&fin);
   const canSelf=own&&[ST[0],ST[1],ST[4]].includes(p.TrangThai)&&w.self;
   const canOff=canReview(u,t)&&!fin&&w.rev;
   return {t:pub(t),ql:isQL(t),p:{st:p.TrangThai,rk:p.TuXepLoai,ud:p.UuDiem||p.GiaiTrinh,hc:p.HanChe,mc:p.MinhChung,mcg:jp(p.MCNhom),fin:p.XepLoaiCuoi,dx:seeOff&&(!own||fin)?p.XepLoaiDX||'':'',dxn:seeOff&&(!own||fin)&&p.NguoiDX?((raw('NhanSu').find(x=>x.Ma==p.NguoiDX)||{}).HoTen||p.NguoiDX):'',nx:(seeOff||(own&&(fin||p.TrangThai==ST[4])))?p.NhanXet:'',bb:p.BatBuocKHT=='TRUE',d6:p.Duoi6T=='TRUE'},
     crit:cs,self:scores(ma,'self'),off:seeOff?scores(ma,'official'):null,auto:{self:bAuto(t,'self'),off:seeOff?bAuto(t,'off'):null},ds:dsOf(t),
     canSelf,canOff,canReview:canReview(u,t),canFinal:canFinal(u,t)&&!fin&&w.rev,canXL:canReview(u,t)&&!PL(u)&&[ST[2],ST[3]].includes(p.TrangThai)&&w.rev,win:w,open:w.self||w.rev}},
 save(u,{ma,src,ans,notes}){const t=emp(ma),p=phieu(ma),cs=critOf(t),S=src=='self'?'self':'official';ans=ans||{};notes=notes||{};
   if(S=='self'){need(u.Ma==ma&&[ST[0],ST[1],ST[4]].includes(p.TrangThai));needOpen(selfOpen(ma))}else{need(canReview(u,t)&&p.TrangThai!=ST[5]);needOpen(revOpen(ma),1)}
   const au=bAuto(t,S=='self'?'self':'off'),ex={};raw('Diem').filter(x=>x.Ma==ma&&x.Nam==KYC&&nsrc(x.Nguon)==S).forEach(x=>ex[x.MaTC]=x);const PU=[],AD=[];
   cs.forEach(c=>{const a=au[c[0]]||ans[c[0]];if(!a)return;if((c[4]=='o'||c[4]=='k')&&a.i!==''&&a.i!=null&&!c[6][+a.i])throw new Error('Mức không hợp lệ: '+c[2]);
     const o={Ma:ma,Nam:KYC,Nguon:S,MaTC:c[0],DapAn:JSON.stringify(a),Diem:pts(c,a)};
     if(o.Diem>c[3])throw new Error('Điểm vượt tối đa');const e0=ex[c[0]];if(!e0)AD.push(o);else if(e0.DapAn!==o.DapAn||+e0.Diem!==o.Diem)PU.push([e0._r,o])});putMany('Diem',PU);addMany('Diem',AD);
   if(S=='self'){Object.assign(p,{TuXepLoai:notes.rk||'',UuDiem:notes.ud||'',HanChe:notes.hc||''});   // minh chứng chỉ nộp cùng nhiệm vụ; link đã nhập ở phiếu trước đây (MinhChung, MCNhom) được giữ nguyên
    if(p.TrangThai==ST[0])p.TrangThai=ST[1]}
   else p.NhanXet=notes.nx||'';
   put('PhieuDG',p._r,p);lg(u.Ma,'Lưu điểm '+S,ma);return {ok:1}},
 submit(u,{ma}){const t=emp(ma),p=phieu(ma);need(u.Ma==ma&&[ST[1],ST[4]].includes(p.TrangThai));needOpen(selfOpen(ma));
   const k0=kyRow();if(moDG(k0)&&today()<moDG(k0)&&!unl(ma))throw new Error('Phiếu tự đánh giá của kỳ này được gửi từ ngày '+vnD(moDG(k0))+' đến '+vnD(hanTu(k0))+'. Bạn có thể lưu nháp trước.');
   const a=scores(ma,'self');if(critOf(t).some(c=>{const x=a[c[0]];return !x||(c[4]=='o'&&(x.i===''||x.i==null))})||!p.TuXepLoai)throw new Error('Cần chọn mức cho mọi tiêu chí và chọn mức tự xếp loại trước khi gửi');
   if(!coMC(t,p))throw new Error('Chưa có minh chứng. Hãy nộp sản phẩm kèm minh chứng ở trang ① Nhiệm vụ & sản phẩm (chỉ cần tải lên một lần, phiếu tự lấy theo).');
   p.TrangThai=ST[2];put('PhieuDG',p._r,p);lg(u.Ma,'Gửi phiếu tự đánh giá');return {ok:1}},
 review(u,{ma,act,why}){const t=emp(ma),p=phieu(ma);need(canReview(u,t)||(u.VaiTro=='vice'&&u.Ma!=t.Ma&&canView(u,t)));needOpen(revOpen(ma),1);
   if(act=='review'&&p.TrangThai==ST[2])p.TrangThai=ST[3];else if(act=='return'&&[ST[2],ST[3]].includes(p.TrangThai)){p.TrangThai=ST[4];p.NhanXet=why||p.NhanXet;p.XepLoaiDX='';p.NguoiDX=''}else throw new Error('Thao tác không hợp lệ');
   put('PhieuDG',p._r,p);lg(u.Ma,'Phiếu: '+act,ma+' '+(why||''));return {ok:1}},
 // Cấp trên trực tiếp chấm duyệt và xếp loại (tổ trưởng -> tổ viên, Phó Hiệu trưởng -> tổ trưởng); Hiệu trưởng phê duyệt cuối (Quy chế Điều 10)
 xepLoai(u,{ma,rk,nx,force,under6}){const t=emp(ma),p=phieu(ma);need(canReview(u,t)&&!PL(u)&&p.TrangThai!=ST[5]);needOpen(revOpen(ma),1);
   if(![ST[2],ST[3]].includes(p.TrangThai))throw new Error('Viên chức chưa gửi phiếu tự chấm');
   if(force&&rk!=RK[3])throw new Error('Trường hợp bắt buộc phải xếp Không hoàn thành nhiệm vụ');if(!under6&&!RK.includes(rk))throw new Error('Chưa chọn xếp loại');
   Object.assign(p,{XepLoaiDX:under6?'':rk,NguoiDX:u.Ma,NhanXet:nx||'',BatBuocKHT:force?'TRUE':'',Duoi6T:under6?'TRUE':'',TrangThai:ST[3]});put('PhieuDG',p._r,p);lg(u.Ma,'Chấm duyệt, xếp loại',ma+': '+(under6?'không xếp loại':rk));return {ok:1}},
 // Hiệu trưởng phê duyệt một lượt theo mức cấp trên trực tiếp đã xếp loại
 duyetXL(u,{mas}){need(PL(u));let n=0;const L=[];(mas||[]).forEach(ma=>{const t=raw('NhanSu').find(x=>x.Ma==ma&&on(x)),p=t&&raw('PhieuDG').find(x=>x.Ma==ma&&x.Nam==KYC);if(!p||!canFinal(u,t)||!coDX(p)||!revOpen(ma))return;
   L.push([p._r,Object.assign({},p,{XepLoaiCuoi:p.XepLoaiDX||'',TrangThai:ST[5]})]);n++});putMany('PhieuDG',L);if(n)lg(u.Ma,'Phê duyệt xếp loại hàng loạt',L.map(x=>x[1].Ma+': '+(x[1].XepLoaiCuoi||'không xếp loại')).join('; '));return {ok:1,n}},
 finalize(u,{ma,rk,nx,force,under6}){const t=emp(ma),p=phieu(ma);need(canFinal(u,t)&&p.TrangThai!=ST[5]&&p.TrangThai!=ST[0]);needOpen(revOpen(ma),1);
   if(force&&rk!=RK[3])throw new Error('Trường hợp bắt buộc phải xếp Không hoàn thành nhiệm vụ');if(!under6&&!RK.includes(rk))throw new Error('Chưa chọn xếp loại');
   Object.assign(p,{XepLoaiCuoi:under6?'':rk,NhanXet:nx||'',BatBuocKHT:force?'TRUE':'',Duoi6T:under6?'TRUE':'',TrangThai:ST[5]});put('PhieuDG',p._r,p);lg(u.Ma,'Hoàn tất xếp loại',ma+': '+(rk||'không xếp loại'));return {ok:1}},
 reopen(u,{ma,why}){need(u.VaiTro=='admin'&&why);const p=phieu(ma);p.TrangThai=ST[3];put('PhieuDG',p._r,p);lg(u.Ma,'Mở lại phiếu',ma+': '+why);return {ok:1}},
 summary(u){need(['admin','principal','vice','head'].includes(u.VaiTro));const L=H.list(u),D=L.filter(x=>x.st==ST[5]&&x.fin&&!x.no6);
   const xs=D.filter(x=>x.fin==RK[0]).length,tt=D.filter(x=>x.fin==RK[1]).length;
   return {L,ratio:xs+tt?Math.round(xs/(xs+tt)*10000)/100:0,locked:locked(),year:KYC}},
 log(u){need(u.VaiTro=='admin');return rows('NhatKy').slice(-80).reverse()},
 // --- Hội đồng ---
 bqList(u){return rows('BieuQuyet').filter(s=>mgmt(u)||String(s.ThanhVien).split(',').includes(u.Ma)).map(s=>{const v=rows('PhieuBQ').filter(x=>x.Id==s.Id),n=String(s.ThanhVien).split(',').length;
   const may=(s.TrangThai=='open'&&String(s.ThanhVien).split(',').includes(u.Ma)&&!v.some(x=>x.Ma==u.Ma));
   return {id:s.Id,ma:s.Ma,ten:emp(s.Ma).HoTen,bimat:s.BiMat=='TRUE',st:s.TrangThai,kl:s.KetLuan,moi:n,da:v.length,may,
     dem:RK.map(r=>mgmt(u)||s.TrangThai=='closed'?v.filter(x=>x.XepLoai==r).length:null),ai:mgmt(u)&&s.BiMat!='TRUE'?v.map(x=>x.Ma+': '+x.XepLoai):null}})},
 bqOpen(u,{ma,bimat,tv}){need(u.VaiTro=='admin');emp(ma);add('BieuQuyet',{Id:Utilities.getUuid().slice(0,8),Ma:ma,BiMat:bimat?'TRUE':'FALSE',TrangThai:'open',ThanhVien:tv.join(',')});lg(u.Ma,'Mở biểu quyết',ma);return {ok:1}},
 bqVote(u,{id,rk}){const s=rows('BieuQuyet').find(x=>x.Id==id);need(s&&s.TrangThai=='open'&&String(s.ThanhVien).split(',').includes(u.Ma)&&RK.includes(rk));
   if(rows('PhieuBQ').some(x=>x.Id==id&&x.Ma==u.Ma))throw new Error('Bạn đã biểu quyết, phiếu đã khóa');add('PhieuBQ',{Id:id,Ma:u.Ma,XepLoai:rk,Luc:new Date().toLocaleString('vi-VN')});lg(u.Ma,'Đã gửi phiếu biểu quyết',id);return {ok:1}},
 bqClose(u,{id,kl}){need(u.VaiTro=='admin');const s=rows('BieuQuyet').find(x=>x.Id==id);s.TrangThai='closed';s.KetLuan=kl||'';put('BieuQuyet',s._r,s);lg(u.Ma,'Đóng biểu quyết',id);return {ok:1}}};

// ================= QUẢN TRỊ TÀI KHOẢN (chỉ admin) =================
H.nsList=u=>{need(u.VaiTro=='admin');return rows('NhanSu').map(t=>({Ma:t.Ma,HoTen:t.HoTen,To:t.To,ChucVu:t.ChucVu,Loai:t.Loai,VaiTro:t.VaiTro,Doan:t.Doan||'',Gr:grp(t),hd:on(t),mk:!!t.Hash&&String(t.DoiMK)!=='TRUE'}))};
H.nsSave=(u,p)=>{need(u.VaiTro=='admin');const ma=String(p.ma||'').trim();
  if(!/^[A-Za-z0-9_-]{2,20}$/.test(ma))throw new Error('Mã chỉ gồm chữ, số, gạch nối, từ 2 đến 20 ký tự');
  if(!String(p.HoTen||'').trim())throw new Error('Cần nhập họ và tên');
  if(!ROLES.includes(p.VaiTro))throw new Error('Vai trò không hợp lệ');if(!['QL','KQL'].includes(p.Loai))throw new Error('Nhóm đối tượng không hợp lệ');
  const all=rows('NhanSu'),ex=all.find(x=>x.Ma==ma);
  const o={Ma:ma,HoTen:String(p.HoTen).trim(),To:String(p.To||'').trim(),ChucVu:String(p.ChucVu||'').trim(),Loai:p.Loai,VaiTro:p.VaiTro,HoatDong:p.hd==='0'||p.hd===false?'FALSE':'TRUE'};
  if(p.Doan!==undefined){if(p.Doan&&!DOAN[p.Doan])throw new Error('Chức vụ Chi đoàn không hợp lệ');if(p.Doan=='BT'&&all.some(x=>x.Ma!=ma&&x.Doan=='BT'&&on(x)))throw new Error('Chi đoàn đã có Bí thư. Hãy đổi chức vụ Đoàn của người đó trước.');o.Doan=p.Doan||''}
  if(p.isNew){if(ex)throw new Error('Mã đã tồn tại');add('NhanSu',Object.assign(o,{DoiMK:'TRUE'}));lg(u.Ma,'Thêm tài khoản',ma)}
  else{if(!ex)throw new Error('Không tìm thấy tài khoản');
    if(ma==u.Ma&&(o.VaiTro!='admin'||o.HoatDong=='FALSE'))throw new Error('Không thể tự hạ quyền hoặc ngừng tài khoản quản trị đang đăng nhập');
    if(ex.VaiTro=='admin'&&(o.VaiTro!='admin'||o.HoatDong=='FALSE')&&!all.some(x=>x.Ma!=ma&&x.VaiTro=='admin'&&on(x)))throw new Error('Hệ thống cần ít nhất một tài khoản quản trị đang hoạt động');
    put('NhanSu',ex._r,Object.assign(ex,o));lg(u.Ma,'Sửa tài khoản',ma)}
  return {ok:1}};
H.nsDel=(u,{ma})=>{need(u.VaiTro=='admin');if(ma==u.Ma)throw new Error('Không thể xóa tài khoản đang đăng nhập');
  const t=rows('NhanSu').find(x=>x.Ma==ma);if(!t)throw new Error('Không tìm thấy tài khoản');
  if(t.VaiTro=='admin'&&!rows('NhanSu').some(x=>x.Ma!=ma&&x.VaiTro=='admin'&&on(x)))throw new Error('Hệ thống cần ít nhất một tài khoản quản trị');
  const used=['PhieuDG','Diem','CongViec'].some(n=>rows(n).some(x=>x.Ma==ma));
  if(used)throw new Error('Tài khoản đã có dữ liệu đánh giá, không xóa hẳn được. Hãy chuyển sang "Ngừng hoạt động" để giữ lịch sử.');
  delRow('NhanSu',t._r);lg(u.Ma,'Xóa tài khoản',ma);return {ok:1}};


// ================= DANH MỤC KPI 13 VỊ TRÍ (nguồn: DanhMuc.gs → trang tính, sửa được trực tiếp) =================
function ensureDanhMuc(){if(rows('NhomKPI').length)return 0;const L=LockService.getScriptLock();L.waitLock(20000);
  try{drop('NhomKPI');if(rows('NhomKPI').length)return 0;nhapDanhMuc();return 1}finally{L.releaseLock()}}
// Chạy tay khi cần nạp lại toàn bộ danh mục gốc (GHI ĐÈ các chỉnh sửa trong 5 trang tính danh mục)
function nhapDanhMuc(){const w=(n,a)=>{const s=sh(n);if(s.getLastRow()>1)s.getRange(2,1,s.getLastRow()-1,Math.max(1,s.getLastColumn())).clearContent();if(a.length)s.getRange(2,1,a.length,a[0].length).setValues(a)};
  w('ViTri',DM_VITRI);w('NhomKPI',DM_KPI);w('CanCu',DM_CANCU);w('QuyTacTrung',DM_QUYTAC);w('ThangMuc',DM_THANG);
  ['ViTri','NhomKPI','CanCu','QuyTacTrung','ThangMuc'].forEach(drop);_dm=null;Object.keys(_ef).forEach(k=>delete _ef[k]);try{lg('HỆ THỐNG','Nạp danh mục gốc 13 vị trí',DM_KPI.length+' nhóm KPI')}catch(e){}}
let _dm=null;const _ef={};
const sp2=v=>String(v||'').split(';').map(x=>x.trim()).filter(Boolean);
function dm(){if(_dm)return _dm;const pos={},order=[],kpi={},cc={},codeVt={},thang=[];
  rows('ViTri').forEach(r=>{pos[r.Ma]={ma:r.Ma,ten:r.Ten,nhom:r.Nhom,pham:r.PhamVi,ql:String(r.QuanLy).toUpperCase()=='TRUE',ty:+r.TyLeKiemNhiem||0};order.push(r.Ma)});
  rows('NhomKPI').sort((a,b)=>(+a.ThuTu||0)-(+b.ThuTu||0)).forEach(r=>{codeVt[r.Ma]=r.ViTri;(kpi[r.ViTri]=kpi[r.ViTri]||[]).push({ma:r.Ma,vt:r.ViTri,ten:r.Ten,ts:+r.TrongSo||0,sp:r.SanPham,tc:r.TieuChuan,cc:sp2(r.CanCu)})});
  rows('CanCu').forEach(r=>cc[r.Ma]={ma:r.Ma,ten:r.Ten,ngay:r.Ngay,nd:r.NoiDung,gc:r.GhiChu});
  rows('ThangMuc').forEach(r=>thang.push([r.Ten,+r.TyLe]));
  const rules=rows('QuyTacTrung').map(r=>({p:r.ViTriChinh,x:r.ViTriKiemNhiem,loai:r.Loai,ma:sp2(r.MaKPI),bb:String(r.BatBuoc).toUpperCase()=='TRUE',ly:r.LyDo}));
  _dm={pos,order,kpi,cc,codeVt,thang:thang.length?thang:DM_THANG,rules};return _dm}
// Suy ra vị trí việc làm từ chức vụ (chỉ là mặc định, Hiệu trưởng xác nhận lại trong mục Cấu hình KPI)
function guessCfg(t){const c=String(t.ChucVu||'').toLowerCase(),D=dm(),o={vt:'',lt:[],kn:[],macDinh:true},ty=v=>(D.pos[v]||{}).ty||30;
  if(/phó hiệu trưởng/.test(c))o.vt='PHT';else if(/hiệu trưởng/.test(c))o.vt='HT';
  else if(/giáo viên/.test(c)){o.vt=/chủ nhiệm/.test(c)?'CN':'GV';if(/tổ trưởng/.test(c))o.kn.push({vt:'TT',ty:ty('TT'),lt:[]});else if(/tổ phó/.test(c))o.kn.push({vt:'TP',ty:ty('TP'),lt:[]})}
  else if(/thư viện/.test(c))o.vt='TV';else if(/thiết bị/.test(c))o.vt='TB';else if(/y tế/.test(c))o.vt='YT';else if(/văn thư/.test(c))o.vt='VT';else if(/kế toán/.test(c))o.vt='KT';
  else if(/hỗ trợ giáo dục|hỗ trợ học sinh|tư vấn/.test(c))o.vt='HTGD';else if(/bảo vệ/.test(c))o.vt='BV';
  return normCfg(o)}
// Cấu hình KPI áp dụng cho kỳ đang xét: bản của kỳ đó; chưa có thì kế thừa kỳ gần nhất trước đó; chưa có nữa thì suy từ chức vụ
function kpiCfg(t){const rs=raw('CauHinhKPI').filter(r=>r.Ma==t.Ma);let r=rs.find(x=>x.Ky==KYC);
  if(!r&&rs.length){const L=kyList(),cur=L.find(k=>k.Id==KYC),tu=ymd((cur||{}).TuNgay);
    const b=rs.map(x=>({x,k:L.find(k=>k.Id==x.Ky)})).filter(o=>o.k&&ymd(o.k.TuNgay)<tu).sort((a,b)=>ymd(a.k.TuNgay)<ymd(b.k.TuNgay)?1:-1)[0];if(b)r=b.x}
  if(!r)return guessCfg(t);let kn=[];try{kn=JSON.parse(r.KiemNhiem||'[]')}catch(e){}
  return {vt:r.ViTri,lt:sp2(r.LoaiTru),kn,macDinh:false,tu:r.Ky}}
// Chuẩn hóa: tự thêm các nhóm bắt buộc loại trừ để không chấm trùng
function normCfg(c){c=JSON.parse(JSON.stringify(c||{}));const D=dm();c.vt=c.vt||'';c.lt=(c.lt||[]).filter(Boolean);c.kn=(c.kn||[]).filter(k=>k&&k.vt);
  c.kn.forEach(k=>{k.lt=(k.lt||[]).filter(Boolean);k.ty=+k.ty||(D.pos[k.vt]||{}).ty||20});
  c.kn.forEach(k=>D.rules.filter(r=>r.loai=='LOAI_TRU'&&r.bb&&(r.p==c.vt||r.p=='*')&&r.x==k.vt).forEach(r=>r.ma.forEach(m=>{const o=D.codeVt[m];
    if(o==c.vt&&c.lt.indexOf(m)<0)c.lt.push(m);else if(o==k.vt&&k.lt.indexOf(m)<0)k.lt.push(m)})));return c}
// Tính danh sách nhóm KPI hiệu lực và trọng số (tổng luôn 70, làm tròn 0,5 điểm) + kiểm tra chống chấm trùng
function effective(c){const D=dm(),loi=[],P=D.pos[c.vt];if(!P)return {eff:[],tong:0,loi:['Chưa xác định vị trí việc làm chính. Hãy chọn vị trí.']};
  const kn=c.kn||[],seen=new Set([c.vt]);let S=0;
  kn.forEach(k=>{const X=D.pos[k.vt];if(!X){loi.push('Vị trí kiêm nhiệm không có trong danh mục: '+k.vt);return}
    if(seen.has(k.vt))loi.push('Vị trí '+X.ten+' bị chọn trùng');seen.add(k.vt);
    if(k.vt=='HT'||k.vt=='PHT')loi.push('Không dùng vị trí '+X.ten+' làm nhiệm vụ kiêm nhiệm');
    D.rules.filter(r=>r.loai=='CAM'&&(r.p==c.vt||r.p=='*')&&r.x==k.vt).forEach(r=>loi.push(r.ly));
    if(!(+k.ty>=5&&+k.ty<=60))loi.push('Tỷ trọng kiêm nhiệm '+X.ten+' phải từ 5% đến 60%');S+=+k.ty||0});
  for(let i=0;i<kn.length;i++)for(let j=i+1;j<kn.length;j++)D.rules.filter(r=>r.loai=='CAM'&&((r.p==kn[i].vt&&r.x==kn[j].vt)||(r.p==kn[j].vt&&r.x==kn[i].vt))).forEach(r=>{if(loi.indexOf(r.ly)<0)loi.push(r.ly)});
  if(S>60)loi.push('Tổng tỷ trọng các nhiệm vụ kiêm nhiệm tối đa 60%');
  const ex=new Set(c.lt||[]);kn.forEach(k=>(k.lt||[]).forEach(m=>ex.add(m)));
  kn.forEach(k=>D.rules.filter(r=>r.loai=='LOAI_TRU'&&r.bb&&(r.p==c.vt||r.p=='*')&&r.x==k.vt).forEach(r=>r.ma.forEach(m=>{if(!ex.has(m))loi.push('Phải loại trừ nhóm '+m+' để không chấm trùng: '+r.ly)})));
  const comps=[{vt:c.vt,sh:100-S,lt:c.lt||[]}].concat(kn.filter(k=>D.pos[k.vt]).map(k=>({vt:k.vt,sh:+k.ty||0,lt:k.lt||[]}))),items=[];
  comps.forEach(cm=>{const gs=(D.kpi[cm.vt]||[]).filter(g=>cm.lt.indexOf(g.ma)<0);if(!gs.length){loi.push('Vị trí '+(D.pos[cm.vt]||{}).ten+' không còn nhóm KPI nào sau khi loại trừ');return}
    const sw=gs.reduce((a,g)=>a+g.ts,0),tg=70*cm.sh/100;gs.forEach(g=>items.push({g,raw:g.ts/sw*tg}))});
  let used=0;items.forEach(it=>{const u=it.raw*2;it.u=Math.floor(u+1e-9);it.f=u-it.u;used+=it.u});
  let rest=140-used;items.slice().sort((a,b)=>b.f-a.f).forEach(it=>{if(rest>0){it.u++;rest--}});
  items.forEach(it=>{if(it.u<1){const m=items.filter(x=>x.u>1).sort((a,b)=>b.u-a.u)[0];if(m){m.u--;it.u=1}}});
  const eff=items.map(it=>Object.assign({},it.g,{ts:it.u/2,ts0:it.g.ts,vtTen:(D.pos[it.g.vt]||{}).ten,chinh:it.g.vt==c.vt}));
  return {eff,tong:eff.reduce((a,g)=>a+g.ts,0),loi}}
const effOf=t=>{const k='E'+t.Ma+'|'+KYC;if(!_ix[k]){const e=effective(normCfg(kpiCfg(t))),d=nhomDoan(t);_ix[k]=d.length?Object.assign({},e,{eff:e.eff.concat(d)}):e}return _ix[k]};
// ===== Nhiệm vụ Chi đoàn: MỘT nhóm chung cho mọi người có chức vụ Đoàn (cột Doan của NhanSu), gộp vào nhiệm vụ của vị trí việc làm =====
// Chấm duyệt như mọi nhiệm vụ khác: tổ viên -> tổ trưởng, tổ trưởng -> Phó Hiệu trưởng, Hiệu trưởng phê duyệt. DV01 chỉ là mã lưu nội bộ, không hiện trên giao diện.
const DOAN={BT:'Bí thư Chi đoàn',PBT:'Phó Bí thư Chi đoàn',UV:'Ủy viên BCH Chi đoàn',DV:'Đoàn viên'};
const nhomDoan=t=>DOAN[t.Doan]?[{ma:'DV01',vt:'DOAN',ten:'Nhiệm vụ Chi đoàn',ts:0,ts0:0,sp:'Kết quả thực hiện công tác Chi đoàn được phân công: sinh hoạt, hoạt động, phong trào Đoàn; kế hoạch, biên bản, báo cáo (nếu được giao phụ trách).',tc:'Tham gia đầy đủ theo kế hoạch Chi đoàn; hoàn thành phần việc được phân công, đúng hạn, có minh chứng; không trùng sản phẩm của nhóm nhiệm vụ khác.',cc:['L20','L21'],vtTen:DOAN[t.Doan],chinh:false}]:[];
// Viên chức quản lý (Quy chế Điều 3): HT, PHT, tổ trưởng, tổ phó, tổ trưởng văn phòng -> Phụ lục 3; còn lại -> Phụ lục 2
const isQL=t=>t.Loai=='QL'||['principal','vice','head'].includes(t.VaiTro)||/tổ trưởng|tổ phó/i.test(String(t.ChucVu||''));
function critOf(t){return CRIT_ALL.concat(isQL(t)?PL3:PL2)}
// Nhiệm vụ dùng để quy đổi điểm: đã phê duyệt, thuộc nhóm nhiệm vụ của vị trí hoặc do cấp thẩm quyền giao
function cvOf(t){const ok=new Set(effOf(t).eff.map(g=>g.ma));return raw('CongViec').filter(x=>x.Ky==KYC&&x.Ma==t.Ma&&x.DM=='Đã phê duyệt'&&(x.Nguon=='giao'||ok.has(x.MaKPI)))}
// Đơn vị phụ trách: tổ trưởng/tổ phó -> viên chức cùng tổ; HT, PHT -> toàn trường
function unitOf(t){const S=new Set(raw('NhanSu').filter(x=>evalable(x)&&x.Ma!=t.Ma&&(['principal','vice'].includes(t.VaiTro)||x.To==t.To)).map(x=>x.Ma));
  return raw('CongViec').filter(x=>x.Ky==KYC&&S.has(x.Ma)&&x.DM=='Đã phê duyệt')}
// Thống kê nhiệm vụ. m='self': theo số liệu viên chức tự khai; m='off': chỉ tính phần đã được người có thẩm quyền nghiệm thu
function tStat(R,m){const s={sl:0,th:0,nt:0,dat:0,psN:0,psD:0,dhN:0,dhD:0,vuot:0,tong:0,wT:0,wHT:0,wQ:0,wQD:0,wDH:0,wDHD:0},td=today(),num=v=>v===''||v==null?null:+v;
  R.forEach(x=>{const sl=Math.max(1,+x.SoLuong||1),w=+x.TrongSo>0?+x.TrongSo:1,nop=!!x.NgayNop,th=nop?Math.min(sl,num(x.SLTH)==null?sl:num(x.SLTH)):0;
    const tds=x.TienDo||tdAuto(x),due=nop||td>hanHL(x),ok=OKTD.includes(tds),gd=m=='off'?!!x.ChatLuong:nop;
    const datSl=x.ChatLuong?(num(x.SLDat)==null?(x.ChatLuong=='Đạt'?th:0):Math.min(th,num(x.SLDat))):(m=='off'?0:th),dat=x.ChatLuong?x.ChatLuong=='Đạt':(m!='off'&&nop);
    s.tong++;s.wT+=w;
    if(x.PhatSinh=='TRUE'){s.psD++;if(nop&&ok)s.psN++}else{s.sl+=sl;if(gd)s.th+=th}
    if(gd){s.nt+=th;s.dat+=datSl;s.wQD+=w;s.wHT+=w;if(dat)s.wQ+=w}
    if(due){s.dhD++;s.wDHD+=w;if(nop&&ok){s.dhN++;s.wDH+=w}}
    if(tds=='Vượt tiến độ'&&dat)s.vuot++});
  Object.keys(s).forEach(k=>s[k]=Math.round(s[k]*100)/100);return s}
// Trục nhiệm vụ: danh sách nhiệm vụ được dùng để quy đổi Phần B (hiển thị trong phiếu)
const jp=v=>{try{return JSON.parse(v||'{}')||{}}catch(e){return {}}};
// Minh chứng nộp MỘT nơi, cùng với nhiệm vụ. Phiếu tự lấy từ nhiệm vụ; chấp nhận cả link đã nhập ở phiếu trước đây
const coMC=(t,p)=>cvOf(t).some(x=>x.NgayNop&&String(x.MinhChung||'').trim())||!!String(p.MinhChung||'').trim()||Object.values(jp(p.MCNhom)).some(v=>String(v||'').trim());
function dsOf(t){const td=today();return cvOf(t).map(x=>{const tds=x.TienDo||tdAuto(x),nop=!!x.NgayNop;
  return {ten:x.Ten,kpi:x.MaKPI,sl:+x.SoLuong||1,slth:x.SLTH,sldat:x.SLDat,ps:x.PhatSinh=='TRUE',giao:x.Nguon=='giao',tds,nop,due:nop||td>hanHL(x),cl:x.ChatLuong,han:hanHL(x),w:+x.TrongSo||1,sp:x.SanPham,mc:x.MinhChung,vb:x.VBGiao}})}
function bAuto(t,m){const s=tStat(cvOf(t),m);
  if(!isQL(t))return {b11:{n:s.th,d:s.sl},b12:s.psD?{n:s.psN,d:s.psD}:{n:1,d:1,kc:1},b21:{n:s.dat,d:s.nt},b31:{n:s.dhN,d:s.dhD},b32:{n:s.vuot,d:s.tong}};
  const v=tStat(unitOf(t),m);
  return {m11:{n:s.wHT,d:s.wT},m12:{n:s.wQ,d:s.wQD},m13:{n:s.wDH,d:s.wDHD},m21:{n:v.wHT,d:v.wT},m22:{n:v.dat,d:v.nt},m23:{n:v.dhN,d:v.dhD}}}
const cfInfo=t=>{const cf=normCfg(kpiCfg(t)),D=dm();return {doan:DOAN[t.Doan]||'',vt:cf.vt,vtTen:(D.pos[cf.vt]||{}).ten||'',kn:cf.kn.map(k=>({vt:k.vt,ten:(D.pos[k.vt]||{}).ten,ty:k.ty})),md:!!kpiCfg(t).macDinh}};
const PLU=u=>['admin','principal'].includes(u.VaiTro);
H.dm=u=>{const D=dm();return {crit:{a:CRIT_ALL,pl2:PL2,pl3:PL3},vt:D.order.map(m=>D.pos[m]),kpi:[].concat(...D.order.map(m=>D.kpi[m]||[])),cc:D.cc,thang:D.thang,rules:D.rules,ck:DM_CHUKY,cd:DM_CACHDO,luuy:DM_LUUY}};
function cfEditable(t){const p=rows('PhieuDG').find(x=>x.Ma==t.Ma&&x.Nam==KYC);return !!KYC&&!locked()&&(!p||[ST[0],ST[1],ST[4]].includes(p.TrangThai))}
H.cfList=u=>{need(PLU(u));const D=dm();return rows('NhanSu').filter(evalable).map(t=>{const raw=kpiCfg(t),n=normCfg(raw),e=effective(n);
  return Object.assign(pub(t),{vt:n.vt,vtTen:(D.pos[n.vt]||{}).ten||'',kn:n.kn.map(k=>({vt:k.vt,ty:k.ty,ten:(D.pos[k.vt]||{}).ten})),md:!!raw.macDinh,tong:e.tong,loi:e.loi.length,sua:cfEditable(t)})})};
H.cfGet=(u,p)=>{need(PLU(u));const t=emp(p.ma),raw=p.cfg||kpiCfg(t),n=normCfg(raw),e=effective(n);
  return {t:pub(t),cfg:n,md:!p.cfg&&!!raw.macDinh,eff:e.eff,tong:e.tong,loi:e.loi,sua:cfEditable(t),ky:KYC}};
H.cfSave=(u,p)=>{need(PLU(u));const t=emp(p.ma);if(!cfEditable(t))throw new Error('Phiếu của kỳ này đã gửi hoặc kỳ đã khóa. Hãy trả phiếu để bổ sung trước khi điều chỉnh cấu hình KPI.');
  const n=normCfg(p.cfg),e=effective(n);if(e.loi.length)throw new Error(e.loi[0]);if(Math.abs(e.tong-70)>1e-9)throw new Error('Tổng trọng số phải bằng 70 điểm');
  const row={Ma:t.Ma,Ky:KYC,ViTri:n.vt,LoaiTru:n.lt.join(';'),KiemNhiem:JSON.stringify(n.kn),NguoiCH:u.Ma,Luc:new Date().toLocaleString('vi-VN'),GhiChu:String(p.gc||'')};
  const ex=rows('CauHinhKPI').find(x=>x.Ma==t.Ma&&x.Ky==KYC);ex?put('CauHinhKPI',ex._r,row):add('CauHinhKPI',row);
  Object.keys(_ef).forEach(k=>delete _ef[k]);lg(u.Ma,'Cấu hình KPI',t.Ma+': '+n.vt+(n.kn.length?' + '+n.kn.map(k=>k.vt+' '+k.ty+'%').join(', '):'')+(p.gc?' | '+p.gc:''));return {ok:1}};

// ================= V2: KỲ ĐÁNH GIÁ, NHIỆM VỤ – SẢN PHẨM – MINH CHỨNG =================
HEAD.KyDG=['Id','Ten','Loai','TuNgay','DenNgay','Khoa','HanTuDG','HanDuyet','MoDK','HanDK','MoDG'];
HEAD.CongViec=['Id','Ky','Ma','Ten','SanPham','TieuChuan','ChiSo','TrongSo','Han','GiaHan','ChamTD','ChamCL','DM','TT','NgayNop','MinhChung','BaoCao','TienDo','ChatLuong','DiemTru','LyDo','XacNhan','SuaNop','SuaCham','PhatSinh','NguoiLap','KeThua','MaKPI','SoLuong','SLTH','SLDat','Nguon','VBGiao','FileNT'];
Object.assign(HEAD,{ViTri:['Ma','Ten','Nhom','PhamVi','QuanLy','TyLeKiemNhiem'],NhomKPI:['Ma','ViTri','Ten','TrongSo','SanPham','TieuChuan','CanCu','ThuTu'],
 CanCu:['Ma','Ten','CoQuan','Ngay','NoiDung','GhiChu','Nguon'],QuyTacTrung:['ViTriChinh','ViTriKiemNhiem','Loai','MaKPI','BatBuoc','LyDo'],ThangMuc:['Ten','TyLe'],
 CauHinhKPI:['Ma','Ky','ViTri','LoaiTru','KiemNhiem','NguoiCH','Luc','GhiChu']});
const MAX_CV=60;
const OKTD=['Đúng hạn','Vượt tiến độ'], DONE=['Hoàn thành','Không hoàn thành'];
let _td='';const today=()=>_td||(_td=Utilities.formatDate(new Date(),'Asia/Ho_Chi_Minh','yyyy-MM-dd'));
const addD=(s,n)=>{const d=new Date(s+'T00:00:00');d.setDate(d.getDate()+n);return Utilities.formatDate(d,'Asia/Ho_Chi_Minh','yyyy-MM-dd')};
// Danh mục kỳ: Quý 4/2026 đánh giá cùng Học kỳ 1 năm học 2026–2027, sau đó Quý 1–4 độc lập, không cộng dồn
const KY_FROM='2026-12-01';   // các kỳ kết thúc trước ngày này không hiển thị
// [Id, tên, loại, từ ngày, đến ngày, mở đăng ký, hạn đăng ký, mở gửi phiếu, hạn tự đánh giá, hạn người có thẩm quyền đánh giá]
const KYDEF=[
['HK1-2026-2027','Quý 4/2026 và Học kỳ 1 năm học 2026–2027','hoc_ky','2026-09-05','2026-12-31','','2026-12-31','2027-01-05','2027-01-08','2027-01-08'],
['Q1-2027','Quý 1/2027','quy','2027-01-01','2027-03-31','2027-01-05','2027-01-08','','2027-04-05','2027-04-05'],
['Q2-2027','Quý 2/2027','quy','2027-04-01','2027-06-30','','2027-04-05','','2027-07-05','2027-07-05'],
['Q3-2027','Quý 3/2027','quy','2027-07-01','2027-09-30','','2027-07-05','','2027-10-05','2027-10-05'],
['Q4-2027','Quý 4/2027','quy','2027-10-01','2027-12-31','','2027-10-05','','2028-01-05','2028-01-05']];
const kyObj=a=>({Id:a[0],Ten:a[1],Loai:a[2],TuNgay:a[3],DenNgay:a[4],MoDK:a[5],HanDK:a[6],MoDG:a[7],HanTuDG:a[8],HanDuyet:a[9]});
const CUR_DEFAULT='HK1-2026-2027';
function ensureKy(){const have=new Set(raw('KyDG').map(k=>String(k.Id)));const miss=KYDEF.filter(a=>!have.has(a[0]));if(!miss.length)return 0;
  const L=LockService.getScriptLock();L.waitLock(20000);
  try{drop('KyDG');const h2=new Set(rows('KyDG').map(k=>String(k.Id)));let n=0;
    KYDEF.forEach(a=>{if(!h2.has(a[0])){add('KyDG',Object.assign({Khoa:'FALSE'},kyObj(a)));n++}});return n}
  finally{L.releaseLock()}}
const seedKy=ensureKy;
const kyList=()=>rows('KyDG');
const kyVis=()=>kyList().filter(k=>ymd(k.DenNgay)>=KY_FROM);
const kyOf=id=>raw('KyDG').find(k=>k.Id==id);
const kyRow=()=>{const k=kyOf(KYC);return k?Object.assign({},k):undefined};
// Kỳ mặc định khi mở ứng dụng: quản trị chọn; không thì tự chọn kỳ còn hạn tự đánh giá, rồi kỳ còn hạn phê duyệt
const _asc=(x,y)=>ymd(x.TuNgay)<ymd(y.TuNgay)?-1:1;
let _dk=null;function defKy(){if(_dk!==null)return _dk;return _dk=defKy0()}
function defKy0(){const L=kyList(),td=today(),c=prop.getProperty('CUR_KY'),live=k=>!khoaKy(k)&&td<=hanDuyet(k);
  const ck=c&&L.find(k=>k.Id==c);if(ck&&live(ck))return c;
  const a=L.filter(k=>live(k)&&ymd(k.TuNgay)<=td&&td<=hanTu(k)).sort(_asc)[0];if(a)return a.Id;
  const b=L.filter(k=>live(k)&&ymd(k.TuNgay)<=td).sort(_asc)[0];if(b)return b.Id;
  const n=L.filter(live).sort(_asc)[0];if(n)return n.Id;
  return (L[L.length-1]||{Id:CUR_DEFAULT}).Id}
function kyInfo(){const cur=defKy(),td=today();
  return {cur,list:kyVis().map(k=>{const tu=ymd(k.TuNgay),den=ymd(k.DenNgay),kh=khoaKy(k),ht=hanTu(k),hd=hanDuyet(k);
    return {Id:k.Id,Ten:k.Ten,Loai:k.Loai,Khoa:kh?'TRUE':'FALSE',tu,den,ht,hd,mdk:moDK(k),hdk:hanDK(k),mdg:moDG(k),nam:+den.slice(0,4),tt:kh?'Đã khóa':td<tu?'Chưa đến kỳ':td<=den?'Đang thực hiện':td<=ht?'Đang đánh giá':td<=hd?'Đang phê duyệt':'Đã đóng'}})}}
H.ky=u=>kyInfo();
H.kySet=(u,{id})=>{need(u.VaiTro=='admin');const k=kyList().find(x=>x.Id==id);if(!k)throw new Error('Không tìm thấy kỳ');if(khoaKy(k))throw new Error('Kỳ đã khóa');
  prop.setProperty('CUR_KY',id);_dk=null;lg(u.Ma,'Chọn kỳ mặc định',id);return kyInfo()};
const isD=v=>/^\d{4}-\d{2}-\d{2}$/.test(v||'');
H.kyAdd=(u,p)=>{need(u.VaiTro=='admin');const id=String(p.id||'').trim();if(!/^[A-Za-z0-9_-]{3,24}$/.test(id))throw new Error('Mã kỳ gồm chữ, số, gạch nối (3–24 ký tự)');
  if(kyList().some(k=>k.Id==id))throw new Error('Mã kỳ đã tồn tại');if(!p.ten)throw new Error('Cần nhập tên kỳ');if(!['hoc_ky','quy'].includes(p.loai))throw new Error('Loại kỳ không hợp lệ');
  if(!isD(p.tu)||!isD(p.den)||p.den<p.tu)throw new Error('Ngày bắt đầu, kết thúc không hợp lệ');
  if((p.ht&&(!isD(p.ht)||p.ht<p.den))||(p.hd&&(!isD(p.hd)||p.hd<(p.ht||p.den))))throw new Error('Hạn tự đánh giá phải sau ngày kết thúc kỳ, hạn phê duyệt phải sau hạn tự đánh giá');
  add('KyDG',{Id:id,Ten:p.ten,Loai:p.loai,TuNgay:p.tu,DenNgay:p.den,Khoa:'FALSE',HanTuDG:p.ht||'',HanDuyet:p.hd||'',HanDK:isD(p.hdk)?p.hdk:'',MoDK:'',MoDG:''});lg(u.Ma,'Thêm kỳ',id);return kyInfo()};
H.kyHan=(u,{id,ht,hd,mdk,hdk,mdg})=>{need(u.VaiTro=='admin');const k=kyList().find(x=>x.Id==id);if(!k)throw new Error('Không tìm thấy kỳ');
  if(!isD(ht)||!isD(hd)||hd<ht||ht<ymd(k.TuNgay))throw new Error('Hạn không hợp lệ (hạn phê duyệt phải sau hạn tự đánh giá)');
  if((hdk&&!isD(hdk))||(mdk&&(!isD(mdk)||mdk>(hdk||hanDK(k))))||(mdg&&(!isD(mdg)||mdg>ht)))throw new Error('Mốc thời gian không hợp lệ (ngày mở phải trước hạn)');
  Object.assign(k,{HanTuDG:ht,HanDuyet:hd});if(hdk!==undefined)Object.assign(k,{HanDK:hdk||'',MoDK:mdk||'',MoDG:mdg||''});
  put('KyDG',k._r,k);lg(u.Ma,'Đặt hạn kỳ '+id,'đăng ký '+(mdk||'')+'→'+hanDK(k)+', tự đánh giá '+(mdg||'')+'→'+ht+', phê duyệt '+hd);return kyInfo()};
// Mở lại nhập liệu cho một người sau khi hệ thống đã tự khóa
H.moNhap=(u,{ma,den,why})=>{need(u.VaiTro=='admin');if(!why)throw new Error('Cần ghi lý do mở lại');emp(ma);if(!isD(den)||den<today())throw new Error('Ngày mở đến phải từ hôm nay trở đi');
  const p=phieu(ma);p.MoDen=den;put('PhieuDG',p._r,p);lg(u.Ma,'Mở lại nhập liệu',ma+' đến '+den+': '+why);return {ok:1}};
// Tải tệp minh chứng, biên bản, thông báo kết luận lên Google Drive của tài khoản chạy ứng dụng
function thuMuc(par,name){const it=par.getFoldersByName(name);return it.hasNext()?it.next():par.createFolder(name)}
function khoTep(){let id=prop.getProperty('DIR');try{if(id)return DriveApp.getFolderById(id)}catch(e){}const f=DriveApp.createFolder('SMART KPI - Minh chứng');prop.setProperty('DIR',f.getId());return f}
H.upload=(u,p)=>{const b=String(p.b64||'');if(!b)throw new Error('Chưa chọn tệp');if(b.length>11200000)throw new Error('Tệp tối đa 8 MB');
  if(!/^(application\/pdf|image\/(png|jpeg|webp)|application\/msword|application\/vnd\.ms-excel|application\/vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|spreadsheetml\.sheet))$/.test(String(p.mime||'')))throw new Error('Chỉ nhận PDF, ảnh, Word, Excel');
  const name=(u.Ma+'_'+KYC+'_'+String(p.name||'tep')).replace(/[\\\/:*?"<>|]/g,'_').slice(0,150);
  const ow=(p.ma&&rows('NhanSu').find(x=>x.Ma==p.ma&&canView(u,x)))||u,dir=thuMuc(thuMuc(khoTep(),KYC||'Chung'),ow.Ma+' - '+ow.HoTen);   // SMART KPI - Minh chứng / <kỳ> / <mã - họ tên>
  const f=dir.createFile(Utilities.newBlob(Utilities.base64Decode(b),p.mime,name));
  try{f.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW)}catch(e){}
  lg(u.Ma,'Tải tệp lên',name);return {url:f.getUrl(),name}};
H.lockYear=u=>{need(u.VaiTro=='admin');const k=kyRow();if(!k)throw new Error('Không tìm thấy kỳ');k.Khoa=khoaKy(k)?'FALSE':'TRUE';put('KyDG',k._r,k);lg(u.Ma,(k.Khoa=='TRUE'?'Khóa kỳ ':'Mở khóa kỳ ')+k.Id);return {locked:k.Khoa=='TRUE'}};
// Người đánh giá tiến độ, chất lượng mặc định: thành viên -> tổ trưởng; tổ trưởng -> Phó Hiệu trưởng (chưa có thì Hiệu trưởng); Phó Hiệu trưởng -> Hiệu trưởng
function lead(t){const a=raw('NhanSu'),f=r=>a.find(x=>on(x)&&x.VaiTro==r&&x.Ma!=t.Ma&&(r!='head'||x.To==t.To));
  if(t.VaiTro=='head'&&f('vice'))return f('vice').Ma;
  if(t.VaiTro=='principal')return (f('admin')||f('principal')).Ma;
  return (['head','vice'].includes(t.VaiTro)||!f('head'))?(f('principal')||f('admin')).Ma:f('head').Ma}
const PL=u=>u.VaiTro=='principal';
const coDX=p=>!!p.NguoiDX&&[ST[2],ST[3]].includes(p.TrangThai), dxTen=p=>!p.NguoiDX?'':String(p.Duoi6T)=='TRUE'?'Không xếp loại':p.XepLoaiDX||'';
const canCv=(u,t)=>(u.Ma==t.Ma||canReview(u,t))&&regOpen(t.Ma);
const needCv=(u,t)=>{const own=u.Ma==t.Ma;need(own||canReview(u,t));needOpen(own?selfOpen(t.Ma):revOpen(t.Ma),!own)};
const canGiao=(u,t)=>u.Ma!=t.Ma&&revOpen(t.Ma)&&(PL(u)||u.VaiTro=='vice'||(u.VaiTro=='head'&&u.To==t.To));
const hanOK=h=>/^\d{4}-\d{2}-\d{2}$/.test(String(h||''))&&String(h)>='2000-01-01';
// Hạn thực tế: nhiệm vụ có hạn vào cuối kỳ (hoặc sau kỳ) được nộp đến hết hạn tự đánh giá của kỳ mà không bị tính trễ
function hanHL(r){const h=ymd(r.GiaHan||r.Han),k=kyOf(r.Ky),d=k?ymd(k.DenNgay):'';return hanOK(d)&&h>=d?hanTu(k):h}
function tdAuto(r){if(!hanOK(ymd(r.GiaHan||r.Han)))return '';const lim=hanHL(r),n=ymd(r.NgayNop);if(!n)return today()>lim?'Trễ hạn':'';
  const k=kyOf(r.Ky),d=k?ymd(k.DenNgay):'',h=ymd(r.Han);return n>lim?'Trễ hạn':n<(hanOK(d)&&d<h?d:h)?'Vượt tiến độ':'Đúng hạn'}
// Người đánh giá: người được ghi ở nhiệm vụ, Hiệu trưởng, hoặc người có thẩm quyền đối với viên chức đó (trừ việc do cấp trên trực tiếp giao)
const danhGia=(u,r,t,m)=>u.Ma!=r.Ma&&(u.Ma==m||PL(u)||(r.Nguon!='giao'&&canReview(u,t)));
// Người chịu trách nhiệm chính, dùng cho danh sách việc chờ: tránh dồn mọi việc về Hiệu trưởng
const chinhXL=(u,r,t)=>r.Nguon=='giao'?(u.Ma==r.ChamTD||u.Ma==r.ChamCL):lead(t)==u.Ma||(!PL(u)&&(u.Ma==r.ChamTD||u.Ma==r.ChamCL));
function acts(u,r,t){if(locked()||u.VaiTro=='admin')return [];const A=[],own=u.Ma==r.Ma,dm=r.DM,tt=r.TT,so=selfOpen(r.Ma),ro=revOpen(r.Ma);
  const isTD=danhGia(u,r,t,r.ChamTD), isCL=danhGia(u,r,t,r.ChamCL),tl=!!String(r.LyDo||'').trim(),rg=regOpen(r.Ma);
  if(dm=='Nháp'&&((own&&(rg||(tl&&so)))||(!own&&canReview(u,t)&&(rg||(tl&&ro)))))A.push('sua','trinh','xoa');
  if(ro&&!own&&dm=='Chờ tổ trưởng duyệt'&&((u.VaiTro=='head'&&u.To==t.To)||PL(u)))A.push('duyet','tuchoi');
  if(ro&&!own&&dm=='Chờ Phó Hiệu trưởng duyệt'&&((u.VaiTro=='vice'&&t.VaiTro=='head')||PL(u)))A.push('duyet','tuchoi');
  if(ro&&!own&&dm=='Chờ Hiệu trưởng phê duyệt'&&PL(u))A.push('duyet','tuchoi');
  if(dm=='Đã phê duyệt'){
    if(own&&so&&['Chưa thực hiện','Chờ chấm tiến độ','Chờ chấm chất lượng'].includes(tt))A.push('nop');
    if(ro&&isTD&&['Chưa thực hiện','Chờ chấm tiến độ'].includes(tt)&&tdAuto(r))A.push('chamtd');
    if(ro&&!own&&(PL(u)||u.Ma==r.NguoiLap&&r.Nguon=='giao')&&['Chưa thực hiện','Chờ chấm tiến độ'].includes(tt))A.push('giahan');
    if(ro&&isCL&&r.NgayNop&&r.TienDo)A.push('chamcl');
    if(own&&so&&r.ChatLuong&&!r.XacNhan)A.push('xacnhan')}
  return A}
const cvRow=(u,x,t)=>({id:x.Id,ma:x.Ma,ai:t.HoTen,ten:x.Ten,sp:x.SanPham,tc:x.TieuChuan,kpi:x.MaKPI||'',ts:x.TrongSo,han:x.Han,gh:x.GiaHan,td:x.ChamTD,cl:x.ChamCL,lap:x.NguoiLap,dm:x.DM,tt:x.TT,nop:x.NgayNop,mc:x.MinhChung,bc:x.BaoCao,tdr:x.TienDo,clr:x.ChatLuong,tru:x.DiemTru,ly:x.LyDo,xn:x.XacNhan,sn:+x.SuaNop||0,sc:+x.SuaCham||0,hl:hanHL(x),ps:x.PhatSinh=='TRUE',kt:!!x.KeThua,sl:+x.SoLuong||1,slth:x.SLTH,sldat:x.SLDat,ng:x.Nguon||'',vb:x.VBGiao,fnt:x.FileNT,acts:acts(u,x,t)});
H.cvList=(u,{ma})=>{const t=emp(ma||u.Ma);need(canView(u,t));const e=effOf(t),D=dm(),R=rows('CongViec').filter(x=>x.Ky==KYC&&x.Ma==t.Ma),cnt={};R.forEach(x=>{const k=x.MaKPI||'';cnt[k]=(cnt[k]||0)+1});
  return {t:pub(t),cf:cfInfo(t),ky:kyRow()||{},max:MAX_CV,defs:lead(t),can:canCv(u,t),giao:canGiao(u,t),win:winOf(t.Ma),ql:isQL(t),loi:e.loi,
   cat:e.eff.map(g=>({ma:g.ma,ten:g.ten,ts:g.ts,vt:g.vtTen,sp:g.sp,tc:g.tc,cc:g.cc.map(c=>({ma:c,ten:(D.cc[c]||{}).ten||c})),n:cnt[g.ma]||0})),
   rows:R.map(x=>cvRow(u,x,t))}};
const slw=p=>{const sl=Math.round(+p.sl||1),w=p.ts===''||p.ts==null?1:+p.ts;if(!(sl>=1&&sl<=500))throw new Error('Số lượng sản phẩm từ 1 đến 500');if(!(w>0&&w<=10))throw new Error('Trọng số nhiệm vụ từ 0,1 đến 10');return [sl,w]};
H.cvSave=(u,p)=>{const t=emp(p.ma),r0=p.id&&raw('CongViec').find(x=>x.Id==p.id&&x.Ky==KYC&&x.Ma==t.Ma);if(r0&&r0.DM=='Nháp'&&String(r0.LyDo||'').trim())needCv(u,t);else needReg(u,t);if(!/^\d{4}-\d{2}-\d{2}$/.test(p.han||''))throw new Error('Hạn hoàn thành không hợp lệ');const [sl,w]=slw(p);
  {const k=kyRow()||{};if(p.han<ymd(k.TuNgay)||p.han>hanTu(k))throw new Error('Hạn hoàn thành phải nằm trong kỳ đánh giá ('+vnD(ymd(k.TuNgay))+' – '+vnD(ymd(k.DenNgay))+')')}
  if(!p.ten||!p.sp||!p.han)throw new Error('Cần tên nhiệm vụ, sản phẩm đầu ra và hạn hoàn thành');
  if(!effOf(t).eff.some(g=>g.ma==p.kpi))throw new Error('Cần chọn một nhóm KPI thuộc cấu hình của vị trí này');
  const all=rows('CongViec').filter(x=>x.Ky==KYC&&x.Ma==t.Ma&&x.Id!=p.id);if(!p.id&&all.length>=MAX_CV)throw new Error('Tối đa '+MAX_CV+' nhiệm vụ mỗi kỳ');
  const nz=v=>String(v||'').trim().toLowerCase().replace(/\s+/g,' '),dup=all.find(x=>nz(x.SanPham)==nz(p.sp)&&(x.MaKPI!=p.kpi||nz(x.Ten)==nz(p.ten)));
  if(dup)throw new Error(dup.MaKPI!=p.kpi?'Sản phẩm này đã gắn với nhóm '+(dup.MaKPI=='DV01'?'Nhiệm vụ Chi đoàn':'KPI '+dup.MaKPI)+'. Một sản phẩm đầu ra chỉ được tính ở một nhóm KPI.':'Nhiệm vụ và sản phẩm này đã có trong kỳ.');
  const ld=lead(t),o={Ky:KYC,Ma:t.Ma,Ten:p.ten,SanPham:p.sp,TieuChuan:p.tc||'',ChiSo:0,TrongSo:w,SoLuong:sl,Han:p.han,ChamTD:p.td||ld,ChamCL:p.cl||ld,PhatSinh:p.ps=='1'||isPS(p.kpi)?'TRUE':'',MaKPI:p.kpi};
  [o.ChamTD,o.ChamCL].forEach(m=>{emp(m);if(m==t.Ma)throw new Error('Người chấm không được là người thực hiện')});
  if(p.id){const r=rows('CongViec').find(x=>x.Id==p.id&&x.Ky==KYC);need(r&&r.DM=='Nháp'&&r.Ma==t.Ma);Object.assign(r,o);put('CongViec',r._r,r)}
  else add('CongViec',Object.assign(o,{Id:Utilities.getUuid().slice(0,8),DM:'Nháp',TT:'Chưa thực hiện',SuaNop:0,SuaCham:0,NguoiLap:u.Ma,Nguon:'dangky'}));
  lg(u.Ma,'Lưu nhiệm vụ',t.Ma+': '+o.Ten);return {ok:1}};
H.cvAct=(u,p)=>{const r=rows('CongViec').find(x=>x.Id==p.id&&x.Ky==KYC);need(r);const t=emp(r.Ma);need(acts(u,r,t).includes(p.act));const td=today();
  switch(p.act){
   case 'xoa':delRow('CongViec',r._r);lg(u.Ma,'Xóa nhiệm vụ nháp',r.Id);return {ok:1};
   case 'trinh':{const co=v=>raw('NhanSu').some(x=>on(x)&&x.VaiTro==v&&x.Ma!=t.Ma&&(v!='head'||x.To==t.To));   // thành viên -> tổ trưởng -> HT; tổ trưởng -> PHT -> HT; PHT -> HT. Thiếu cấp nào thì trình thẳng Hiệu trưởng
     r.DM=u.Ma==t.Ma&&['staff','council'].includes(t.VaiTro)&&co('head')?'Chờ tổ trưởng duyệt':u.Ma==t.Ma&&t.VaiTro=='head'&&co('vice')?'Chờ Phó Hiệu trưởng duyệt':'Chờ Hiệu trưởng phê duyệt';break}
   case 'duyet':r.DM=PL(u)?'Đã phê duyệt':'Chờ Hiệu trưởng phê duyệt';break;   // Hiệu trưởng duyệt ở bước nào cũng là phê duyệt cuối
   case 'tuchoi':r.DM='Nháp';r.LyDo=p.ly||'Trả lại để chỉnh sửa';break;
   case 'nop':{if(!p.mc||!p.bc)throw new Error('Phải có minh chứng và báo cáo thực hiện');const sl=+r.SoLuong||1,n=p.slth===''||p.slth==null?sl:Math.round(+p.slth);
     if(!(n>=0&&n<=sl))throw new Error('Số sản phẩm hoàn thành phải từ 0 đến '+sl);r.SLTH=n}
     if(r.NgayNop){if(+r.SuaNop>=2)throw new Error('Đã sửa tối đa 2 lần, cần quản trị mở lại');r.SuaNop=+r.SuaNop+1}else{r.NgayNop=td;r.TT='Chờ chấm tiến độ'}
     r.MinhChung=p.mc;r.BaoCao=p.bc;break;
   case 'giahan':if(!p.d||p.d<=r.Han)throw new Error('Hạn gia hạn phải sau hạn ban đầu');r.GiaHan=p.d;break;
   case 'chamtd':r.TienDo=tdAuto(r);if(!r.NgayNop){r.TT='Không hoàn thành';r.ChatLuong=''}else r.TT='Chờ chấm chất lượng';break;   // trễ hạn vẫn nghiệm thu, bị trừ ở tiêu chí tiến độ
   case 'chamcl':{const tru=Math.max(0,+p.tru||0);if(tru>+r.TrongSo)throw new Error('Điểm trừ vượt trọng số');
     if(p.dat!='1'&&!p.ly)throw new Error('Không đạt phải ghi lý do');
     if(r.ChatLuong){if(+r.SuaCham>=2)throw new Error('Đã sửa kết quả chấm tối đa 2 lần, cần quản trị mở lại');r.SuaCham=+r.SuaCham+1}
     const th=r.SLTH===''||r.SLTH==null?(+r.SoLuong||1):+r.SLTH,nd=p.sldat===''||p.sldat==null?(p.dat=='1'?th:0):Math.round(+p.sldat);
     if(!(nd>=0&&nd<=th))throw new Error('Số sản phẩm đạt phải từ 0 đến '+th);r.SLDat=nd;if(p.fnt)r.FileNT=p.fnt;
     r.ChatLuong=p.dat=='1'?'Đạt':'Không đạt';r.DiemTru=tru;r.LyDo=p.ly||'';r.XacNhan='';r.TT=p.dat=='1'?'Hoàn thành':'Không hoàn thành';break}
   case 'xacnhan':r.XacNhan=p.ok=='1'?'Thống nhất':'Không thống nhất: '+(p.y||'');break}
  put('CongViec',r._r,r);lg(u.Ma,'Nhiệm vụ: '+p.act,r.Id+' '+r.Ma);return {ok:1}};
H.cvMo=(u,{id,why})=>{need(u.VaiTro=='admin'&&why);const r=rows('CongViec').find(x=>x.Id==id&&x.Ky==KYC);r.SuaNop=0;r.SuaCham=0;put('CongViec',r._r,r);lg(u.Ma,'Mở lại quyền sửa nhiệm vụ',id+': '+why);return {ok:1}};
// Nhóm nhiệm vụ có tên "phát sinh" (ví dụ GV07) luôn được tính vào tiêu chí 1.2 Phụ lục 2
const isPS=m=>!!m&&raw('NhomKPI').some(r=>r.Ma==m&&/phát sinh/i.test(String(r.Ten)));
const hanKy=k=>{const d=ymd((k||{}).DenNgay);return hanOK(d)?d:''};
const cvTpl=(t,g,k,u)=>({PhatSinh:isPS(g.ma)?'TRUE':'',Id:Utilities.getUuid().slice(0,8),Ky:KYC,Ma:t.Ma,Ten:g.ten,SanPham:g.sp,TieuChuan:g.tc,ChiSo:0,TrongSo:1,SoLuong:1,Han:hanKy(k),ChamTD:lead(t),ChamCL:lead(t),DM:'Nháp',TT:'Chưa thực hiện',SuaNop:0,SuaCham:0,NguoiLap:u.Ma,MaKPI:g.ma,Nguon:'dangky'});
H.cvAdd=(u,{ma,kpi})=>{const t=emp(ma);needReg(u,t);const g=effOf(t).eff.find(x=>x.ma==kpi);if(!g)throw new Error('Nhóm KPI không thuộc cấu hình của vị trí này');
  const ex=rows('CongViec').filter(x=>x.Ky==KYC&&x.Ma==t.Ma);if(ex.length>=MAX_CV)throw new Error('Tối đa '+MAX_CV+' nhiệm vụ mỗi kỳ');
  if(ex.some(x=>x.MaKPI==kpi&&x.Ten==g.ten))throw new Error('Nhiệm vụ mẫu của nhóm này đã có trong kỳ');if(ex.some(x=>x.MaKPI!=kpi&&String(x.SanPham).trim()==String(g.sp).trim()))throw new Error('Sản phẩm này đã gắn với nhóm KPI khác');
  add('CongViec',cvTpl(t,g,kyRow(),u));lg(u.Ma,'Thêm nhiệm vụ từ danh mục',t.Ma+': '+kpi);return {ok:1}};
H.cvMau=(u,{ma})=>{const t=emp(ma);needReg(u,t);const k=kyRow(),ex=rows('CongViec').filter(x=>x.Ky==KYC&&x.Ma==t.Ma),have=new Set(ex.map(x=>x.MaKPI));
  const ch=effOf(t).eff.filter(g=>!have.has(g.ma)).slice(0,Math.max(0,MAX_CV-ex.length));addMany('CongViec',ch.map(g=>cvTpl(t,g,k,u)));
  lg(u.Ma,'Tạo danh mục chuẩn',t.Ma+': '+ch.length+' nhóm KPI');return {ok:ch.length}};
H.cvKT=(u,{ma})=>{const t=emp(ma);needReg(u,t);const L=kyVis(),i=L.findIndex(k=>k.Id==KYC);if(i<1)throw new Error('Không có kỳ trước trong hệ thống');
  const all=rows('CongViec'),cur=all.filter(x=>x.Ky==KYC&&x.Ma==t.Ma),den=ymd(L[i].DenNgay),ok=new Set(effOf(t).eff.map(g=>g.ma));let n=0;
  all.filter(x=>x.Ky==L[i-1].Id&&x.Ma==t.Ma&&x.DM=='Đã phê duyệt'&&!DONE.includes(x.TT)&&(ok.has(x.MaKPI)||x.Nguon=='giao')&&!cur.some(c=>c.KeThua==x.Id)).slice(0,Math.max(0,MAX_CV-cur.length)).forEach(x=>{
   add('CongViec',{Id:Utilities.getUuid().slice(0,8),Ky:KYC,Ma:t.Ma,Ten:x.Ten,SanPham:x.SanPham,TieuChuan:x.TieuChuan,ChiSo:0,TrongSo:1,Han:den,ChamTD:x.ChamTD,ChamCL:x.ChamCL,DM:'Nháp',TT:'Chưa thực hiện',SuaNop:0,SuaCham:0,PhatSinh:x.PhatSinh,NguoiLap:u.Ma,KeThua:x.Id,MaKPI:x.MaKPI,SoLuong:x.SoLuong||1,TrongSo:x.TrongSo||1,Nguon:x.Nguon||'dangky',VBGiao:x.VBGiao||''});n++});
  lg(u.Ma,'Kế thừa nhiệm vụ chưa hoàn tất',t.Ma+': '+n);return {n}};
// Nhiệm vụ do cấp có thẩm quyền giao theo yêu cầu công tác (thông báo kết luận, biên bản họp...): đã phê duyệt ngay, người giao là người nghiệm thu
H.cvGiao=(u,p)=>{const t=emp(p.ma);need(u.Ma!=t.Ma&&(PL(u)||u.VaiTro=='vice'||(u.VaiTro=='head'&&u.To==t.To)));needOpen(revOpen(t.Ma),1);
  if(!p.ten||!p.sp||!/^\d{4}-\d{2}-\d{2}$/.test(p.han||''))throw new Error('Cần tên nhiệm vụ, sản phẩm đầu ra và hạn hoàn thành');
  if(!String(p.vb||'').trim())throw new Error('Cần đính kèm thông báo kết luận, biên bản họp hoặc văn bản giao nhiệm vụ');
  if(p.kpi&&!effOf(t).eff.some(g=>g.ma==p.kpi))throw new Error('Nhóm nhiệm vụ không thuộc vị trí của viên chức này');
  const [sl,w]=slw(p);if(rows('CongViec').filter(x=>x.Ky==KYC&&x.Ma==t.Ma).length>=MAX_CV)throw new Error('Tối đa '+MAX_CV+' nhiệm vụ mỗi kỳ');
  add('CongViec',{Id:Utilities.getUuid().slice(0,8),Ky:KYC,Ma:t.Ma,Ten:p.ten,SanPham:p.sp,TieuChuan:p.tc||'',ChiSo:0,TrongSo:w,SoLuong:sl,Han:p.han,ChamTD:u.Ma,ChamCL:u.Ma,
    DM:'Đã phê duyệt',TT:'Chưa thực hiện',SuaNop:0,SuaCham:0,PhatSinh:p.ps=='0'&&!isPS(p.kpi)?'':'TRUE',NguoiLap:u.Ma,MaKPI:p.kpi||'',Nguon:'giao',VBGiao:String(p.vb).trim()});
  lg(u.Ma,'Giao nhiệm vụ',t.Ma+': '+p.ten);return {ok:1}};
// ===== Việc cần làm của người đăng nhập (Trang chủ, Duyệt & chấm) =====
H.inbox=u=>{const E={};raw('NhanSu').forEach(t=>E[t.Ma]=t);const dn=[],nt=[],td0=today();
  raw('CongViec').filter(x=>x.Ky==KYC&&E[x.Ma]&&x.Ma!=u.Ma).forEach(x=>{const t=E[x.Ma];if(!(canView(u,t)||PL(u)||u.Ma==x.ChamTD||u.Ma==x.ChamCL))return;
    const a=acts(u,x,t);if(a.includes('duyet'))dn.push(cvRow(u,x,t));else if(chinhXL(u,x,t)&&((a.includes('chamtd')&&x.NgayNop)||(a.includes('chamtd')&&!x.NgayNop&&today()>hanHL(x))||(a.includes('chamcl')&&x.TT=='Chờ chấm chất lượng')))nt.push(cvRow(u,x,t))});
  const P={};raw('PhieuDG').filter(x=>x.Nam==KYC).forEach(x=>P[x.Ma]=x);
  const ph=raw('NhanSu').filter(t=>evalable(t)&&t.Ma!=u.Ma&&canReview(u,t)&&P[t.Ma]&&[ST[2],ST[3]].includes(P[t.Ma].TrangThai)&&(PL(u)?lead(t)==u.Ma||!!P[t.Ma].NguoiDX:!P[t.Ma].NguoiDX)).map(t=>Object.assign(pub(t),{st:P[t.Ma].TrangThai,dx:dxTen(P[t.Ma])}));
  let my=null;if(u.VaiTro!='admin'){const M=raw('CongViec').filter(x=>x.Ky==KYC&&x.Ma==u.Ma),ap=M.filter(x=>x.DM=='Đã phê duyệt'),cn=ap.filter(x=>!x.NgayNop&&!DONE.includes(x.TT)),p=P[u.Ma]||{},td=today();
    const hs=cn.map(hanHL).sort();
    my={tong:M.length,nhap:M.filter(x=>x.DM=='Nháp').length,cho:M.filter(x=>String(x.DM).indexOf('Chờ')==0).length,chuaNop:cn.length,han:hs[0]||'',tre:hs.some(h=>h<td),xn:ap.filter(x=>x.ChatLuong&&!x.XacNhan).length,
      ht:ap.filter(x=>x.TT=='Hoàn thành').length,st:p.TrangThai||ST[0],nx:p.TrangThai==ST[4]?p.NhanXet:''}}
  const bq=rows('BieuQuyet').filter(s=>s.TrangThai=='open'&&String(s.ThanhVien).split(',').includes(u.Ma)&&!rows('PhieuBQ').some(v=>v.Id==s.Id&&v.Ma==u.Ma)).length;
  // Kỳ khác đang mở đăng ký nhiệm vụ (ví dụ vừa đánh giá Quý 4 vừa đăng ký Quý 1)
  const dk=u.VaiTro=='admin'?[]:kyVis().filter(k=>k.Id!=KYC&&!khoaKy(k)&&td0<=hanDK(k)&&td0>=(moDK(k)||ymd(k.TuNgay))).map(k=>({id:k.Id,ten:k.Ten,han:hanDK(k),n:raw('CongViec').filter(x=>x.Ky==k.Id&&x.Ma==u.Ma).length}));
  return {dn,nt,ph,my,bq,dk,win:winOf(u.Ma)}};
// Trang chủ: một lần gọi lấy đủ việc cần làm, số liệu cá nhân và thống kê đơn vị
H.home=u=>({u:pub(u),ib:H.inbox(u),me:u.VaiTro=='admin'?null:H.me(u),dash:(mgmt(u)||u.VaiTro=='head')?H.dash(u):null});
// ===== Tổng hợp năm (Quy chế Điều 11: xếp loại hằng năm; kết quả từng kỳ dùng để theo dõi theo Điều 14) =====
// Quy tắc mặc định: điểm năm = trung bình cộng điểm các kỳ trong năm; mỗi kỳ lấy điểm cấp có thẩm quyền, chưa có thì lấy điểm tự chấm (đánh dấu)
H.nam=(u,{nam})=>{need(mgmt(u)||u.VaiTro=='head');const Y=+nam||+ymd((kyOf(KYC||defKy())||{}).DenNgay).slice(0,4)||new Date().getFullYear();
  const K=kyList().filter(k=>+ymd(k.DenNgay).slice(0,4)==Y).sort(_asc),ids=new Set(K.map(k=>k.Id)),P={},S={};
  rows('PhieuDG').filter(x=>ids.has(x.Nam)).forEach(x=>P[x.Ma+'|'+x.Nam]=x);
  rows('Diem').filter(x=>ids.has(x.Nam)).forEach(x=>{const k=x.Ma+'|'+x.Nam+'|'+nsrc(x.Nguon);S[k]=S[k]||{};S[k][x.MaTC]=+x.Diem||0});
  const L=rows('NhanSu').filter(t=>evalable(t)&&canView(u,t)).map(t=>{const cs=critOf(t).map(c=>c[0]),sum=o=>o?Math.round(cs.reduce((a,c)=>a+(o[c]||0),0)*100)/100:null;
    const ky=K.map(k=>{const p=P[t.Ma+'|'+k.Id]||{},off=sum(S[t.Ma+'|'+k.Id+'|official']),self=sum(S[t.Ma+'|'+k.Id+'|self']),fin=p.TrangThai==ST[5];
      return {id:k.Id,v:fin&&off!=null?off:self,chinh:fin&&off!=null,fin:p.XepLoaiCuoi||'',no6:p.Duoi6T=='TRUE'}});
    const c=ky.filter(x=>x.v!=null&&x.v>0),tb=c.length?Math.round(c.reduce((a,x)=>a+x.v,0)/c.length*100)/100:null;
    return Object.assign(pub(t),{ky,tb,du:c.length==K.length&&c.every(x=>x.chinh),de:tb==null?'':tb>=90?RK[0]:tb>=70?RK[1]:tb>=50?RK[2]:RK[3]})});
  const nams=[...new Set(kyList().map(k=>+ymd(k.DenNgay).slice(0,4)))].sort();
  return {nam:Y,nams,ky:K.map(k=>({id:k.Id,ten:k.Ten})),L}};
// ===== Tổng quan CÁ NHÂN: chỉ dữ liệu của chính người đăng nhập =====
const _get=H.get;H.get=(u,p)=>{const r=_get(u,p),t=emp(p.ma),D=dm(),cc={};r.crit.forEach(c=>{if(c[4]=='k')(c[7].cc||[]).forEach(m=>cc[m]=D.cc[m]?{ten:D.cc[m].ten,nd:D.cc[m].nd,gc:D.cc[m].gc}:{ten:m})});r.cc=cc;r.cf=cfInfo(t);return r};
H.me=u=>{need(u.VaiTro!='admin');const cs=critOf(u),A=cs.filter(c=>c[5]=='ALL'),B=cs.filter(c=>c[5]!='ALL');
  const sc=(src)=>{const o={};raw('Diem').filter(x=>x.Ma==u.Ma&&x.Nam==KYC&&nsrc(x.Nguon)==src).forEach(x=>o[x.MaTC]=JSON.parse(x.DapAn));return o};
  const p=rows('PhieuDG').find(x=>x.Ma==u.Ma&&x.Nam==KYC)||{},fin=p.TrangThai==ST[5],st=p.TrangThai||ST[0],s=sc('self');
  const cur={st,self:total(cs,s),a:total(A,s),b:total(B,s),off:fin?total(cs,sc('official')):null,fin:fin?(p.Duoi6T=='TRUE'?'Không xếp loại':p.XepLoaiCuoi):'',nx:fin||st==ST[4]?p.NhanXet:'',
    win:winOf(u.Ma),open:selfOpen(u.Ma),canSelf:selfOpen(u.Ma)&&[ST[0],ST[1],ST[4]].includes(st)};
  const T=raw('CongViec').filter(x=>x.Ky==KYC&&x.Ma==u.Ma),td=today(),d7=addD(td,7),han=hanHL,late=x=>x.DM=='Đã phê duyệt'&&!DONE.includes(x.TT)&&han(x)<td;
  const Ta=T.filter(x=>x.DM=='Đã phê duyệt');
  const tk={tong:T.length,nhap:T.filter(x=>x.DM=='Nháp').length,cho:T.filter(x=>x.DM.indexOf('Chờ')==0).length,ht:Ta.filter(x=>x.TT=='Hoàn thành').length,kht:Ta.filter(x=>x.TT=='Không hoàn thành').length,tre:Ta.filter(late).length,
    dang:Ta.filter(x=>!DONE.includes(x.TT)&&!late(x)).length,sap:Ta.filter(x=>!DONE.includes(x.TT)&&han(x)>=td&&han(x)<=d7).length};
  const ds=Ta.filter(x=>!DONE.includes(x.TT)).sort((a,b)=>String(han(a))<String(han(b))?-1:1).slice(0,6).map(x=>({ten:x.Ten,han:han(x),tt:x.TT,tre:late(x)}));
  return {me:pub(u),cf:cfInfo(u),cur,tk,ds,ratio:{a:A.reduce((q,c)=>q+c[3],0),b:B.reduce((q,c)=>q+c[3],0)}}};

// ===== Tổng quan quản lý (chỉ gồm dữ liệu trong phạm vi quyền của người đăng nhập) =====
H.dash=u=>{const L=H.list(u),k=kyRow()||{},td=today(),ids=new Set(L.map(x=>x.Ma)),E={};raw('NhanSu').forEach(t=>E[t.Ma]=t);
 const A=raw('CongViec').filter(x=>x.Ky==KYC&&ids.has(x.Ma)),T=A.filter(x=>x.DM=='Đã phê duyệt'),c=(a,f)=>a.filter(f).length,avg=a=>a.length?Math.round(a.reduce((s,x)=>s+x,0)/a.length*100)/100:0;
 const late=x=>!DONE.includes(x.TT)&&hanHL(x)<td;
 const tos=[...new Set(L.map(x=>x.To))].map(to=>{const m=L.filter(x=>x.To==to),tk=T.filter(x=>E[x.Ma]&&E[x.Ma].To==to);
  return {to,n:m.length,self:avg(m.filter(x=>x.self>0).map(x=>x.self)),off:avg(m.filter(x=>x.off!=null&&x.st==ST[5]).map(x=>x.off)),tong:tk.length,ht:c(tk,x=>x.TT=='Hoàn thành')}});
 const mo=[],a0=ymd(k.TuNgay)||td,a1=ymd(k.DenNgay)||td;let y=+a0.slice(0,4),m=+a0.slice(5,7);const ey=+a1.slice(0,4),em=+a1.slice(5,7);
 while((y<ey||(y==ey&&m<=em))&&mo.length<8){mo.push(y+'-'+String(m).padStart(2,'0'));if(++m>12){m=1;y++}}
 const tr=mo.map(s=>({l:'T'+(+s.slice(5)),v:T.length?Math.round(c(T,x=>x.NgayNop&&String(x.NgayNop).slice(0,7)<=s)/T.length*100):0}));
 const ds=T.filter(x=>!DONE.includes(x.TT)).sort((a,b)=>String(a.Han)<String(b.Han)?-1:1).slice(0,8).map(x=>({ten:x.Ten,ai:(E[x.Ma]||{}).HoTen,han:hanHL(x),tt:x.TT,tre:late(x)}));
 let cho=0;A.forEach(x=>{const t=E[x.Ma];if(!t)return;const a=acts(u,x,t);if(a.includes('duyet')||a.includes('xacnhan')||(chinhXL(u,x,t)&&a.includes('chamtd')&&x.NgayNop)||(chinhXL(u,x,t)&&(a.includes('chamcl')&&x.TT=='Chờ chấm chất lượng')))cho++});
 const ph=L.filter(x=>x.Ma!=u.Ma&&(x.st==ST[2]||x.st==ST[3])).length;
 const acc=u.VaiTro=='admin'?(a=>({tong:a.length,hd:a.filter(on).length,chua:a.filter(on).filter(x=>!x.Hash||String(x.DoiMK)==='TRUE').length}))(rows('NhanSu')):null;
 const gr={};L.forEach(x=>gr[x.Gr]=(gr[x.Gr]||0)+1);
 return {n:L.length,gr,st:ST.map(s=>c(L,x=>x.st==s)),rk:RK.map(r=>c(L,x=>x.st==ST[5]&&x.fin==r&&!x.no6)),tos,tr,ds,cho,ph,acc,
  t:{tong:T.length,ht:c(T,x=>x.TT=='Hoàn thành'),tre:c(T,x=>late(x)||x.TienDo=='Trễ hạn'),dang:c(T,x=>!DONE.includes(x.TT)&&!late(x))}}};

// ===== CHẠY TAY 1 LẦN: sửa nhiệm vụ bị lỗi do phiên bản cũ tạo ra =====
// - Hạn trống hoặc trước năm 2000 (ví dụ 1970-01-01) -> đặt bằng ngày kết thúc kỳ của nhiệm vụ đó
// - Người chấm tiến độ/chất lượng là tài khoản quản trị -> đổi sang tổ trưởng/Hiệu trưởng phụ trách
// Cách dùng: chọn hàm suaNhiemVuLoi ở thanh công cụ Apps Script rồi bấm Chạy, xem kết quả ở Nhật ký thực thi.
function suaNhiemVuLoi(){const K={};kyList().forEach(k=>K[k.Id]=ymd(k.DenNgay));const AD=new Set(rows('NhanSu').filter(x=>x.VaiTro=='admin').map(x=>String(x.Ma)));
  let nh=0,nc=0;rows('CongViec').forEach(r=>{let ch=false;
    if(!hanOK(ymd(r.Han))&&hanOK(K[r.Ky])){r.Han=K[r.Ky];nh++;ch=true}
    if(r.GiaHan&&!hanOK(ymd(r.GiaHan))){r.GiaHan='';ch=true}
    const t=rows('NhanSu').find(x=>x.Ma==r.Ma);
    if(t&&(AD.has(String(r.ChamTD))||AD.has(String(r.ChamCL)))){const ld=lead(t);if(ld&&!AD.has(String(ld))&&ld!=t.Ma){if(AD.has(String(r.ChamTD)))r.ChamTD=ld;if(AD.has(String(r.ChamCL)))r.ChamCL=ld;nc++;ch=true}}
    if(ch)put('CongViec',r._r,r)});
  bump();Logger.log('Đã sửa hạn cho '+nh+' nhiệm vụ; đổi người nghiệm thu cho '+nc+' nhiệm vụ.'+(nc?'':' (Nếu còn nhiệm vụ do ADMIN nghiệm thu, hãy tạo tài khoản Hiệu trưởng hoặc tổ trưởng của tổ rồi chạy lại.)'))}

// ===== CHẠY TAY KHI CẦN: đặt lại tài khoản ADMIN về mật khẩu mặc định kpi@2026 =====
// Cách dùng: chọn hàm datLaiAdmin ở thanh công cụ Apps Script rồi bấm Chạy.
function datLaiAdmin(){
  const s=sh('NhanSu'),v=s.getDataRange().getValues(),dong=[];
  for(let i=1;i<v.length;i++) if(String(v[i][0]).trim().toUpperCase()=='ADMIN') dong.push(i+1);
  if(!dong.length){
    s.appendRow(['ADMIN','Quản trị hệ thống','Tổ Văn phòng','Quản trị','KQL','admin','TRUE','','','TRUE']);
  }else{
    for(let k=dong.length-1;k>=1;k--) s.deleteRow(dong[k]);          // xóa các dòng ADMIN trùng
    s.getRange(dong[0],1,1,1).setValue('ADMIN');
    s.getRange(dong[0],6,1,5).setValues([['admin','TRUE','','','TRUE']]); // VaiTro, HoatDong, Salt, Hash, DoiMK
  }
  drop('NhanSu');try{cache.remove('f_ADMIN')}catch(e){}
  Logger.log('Đã đặt lại ADMIN: mật khẩu kpi@2026, đăng nhập xong hệ thống sẽ yêu cầu đổi.');
}

// ===== NÂNG CẤP 27/12/2026 (giữ nguyên toàn bộ dữ liệu nhiệm vụ, minh chứng, phiếu, điểm) =====
// CHẠY TAY 1 LẦN hàm capNhatHeThong: sao lưu Trang tính, đặt mốc thời gian các kỳ, cập nhật danh sách Tổ Văn phòng và Tổ trưởng, bật giữ nóng.
// Nếu quên chạy, phần nâng cấp dữ liệu vẫn tự thực hiện ở lần đăng nhập đầu tiên (không có bản sao lưu).
const MIGV='2026-12-27d';
// Danh sách Chi đoàn: [họ tên, chức vụ Đoàn, là tổ trưởng chuyên môn theo danh sách]
const DS_DOAN=[['Trần Thị Diệu Hiền','BT',1],['Lê Thị Hồng Thắm','PBT'],['Mạc Tố Nguyên','UV',1],['Đoàn Minh Hiền','UV'],['Ngô Thúy Kiều','DV',1],['Hà Thị Kim Hoàng','DV'],['Lê Thị Liểu','DV'],['Nguyễn Thị Bích Hợp','DV'],['Hà Thị Thuý Hằng','DV'],['Nguyễn Minh Triết','DV'],['Bùi Thị Ngọc Thảo','DV'],['Neàng Sóc Na','DV'],['Phạm Thị Yến Linh','DV']];
// Danh sách Tổ Văn phòng theo bảng phân công trực: [họ tên, chức vụ, là tổ trưởng]
const TO_VP=[['Trần Thị Thu Thủy','Nhân viên văn thư, Tổ trưởng Tổ Văn phòng',1],['Nguyễn Thị Tuyết Hạnh','Nhân viên thư viện'],['Lê Thái Bình','Nhân viên thiết bị'],['Hồ Thị Mỹ Linh','Nhân viên tư vấn tâm lý học sinh'],
 ['Phan Thị Bé Bảy','Nhân viên y tế'],['Huỳnh Thị Cẩm','Nhân viên thư viện'],['Lâm Thị Kim Xuân','Nhân viên tư vấn tâm lý học sinh'],['Nguyễn Thị Kim Hưng','Nhân viên kế toán']];
function capNhatHeThong(){const ss=SpreadsheetApp.getActive(),ten='SAO LƯU '+Utilities.formatDate(new Date(),'Asia/Ho_Chi_Minh','yyyy-MM-dd HH.mm')+' - '+ss.getName();
  ss.copy(ten);Logger.log('1. Đã sao lưu: '+ten);reset();lamMoiBoNho();
  Logger.log('2. Nâng cấp dữ liệu: '+(nangCap()||'đã thực hiện trước đó, không làm lại'));flush();batGiuNong();Logger.log('XONG. Tiếp theo: Triển khai → Quản lý các lần triển khai → ✏ → Phiên bản mới → Triển khai.')}
const boDau=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/\s+/g,' ').trim();
function nangCap(){if(_mem.MIG===MIGV)return '';if(prop.getProperty('MIG')===MIGV){try{cache.put('MIG',MIGV,TTL)}catch(e){}return ''}
  const L=LockService.getScriptLock();L.waitLock(20000);
  try{if(prop.getProperty('MIG')===MIGV)return '';const kq=[];['KyDG','NhanSu','CauHinhKPI'].forEach(drop);
    // 1) Mốc thời gian của 5 kỳ: chỉ đặt một lần, chạy lại không ghi đè mốc quản trị đã sửa
    const MC=prop.getProperty('MIG')||'',lan1=!MC;
    if(lan1){KYDEF.forEach(a=>{const k=rows('KyDG').find(x=>x.Id==a[0]);if(!k)return;const cu=[ymd(k.TuNgay),ymd(k.DenNgay),ymd(k.HanTuDG),ymd(k.HanDuyet)].join('/');put('KyDG',k._r,Object.assign(k,kyObj(a)));lg('HỆ THỐNG','Đặt mốc thời gian kỳ '+a[0],'trước đó: '+cu)});
      prop.setProperty('CUR_KY',CUR_DEFAULT);kq.push('đã đặt mốc thời gian '+KYDEF.length+' kỳ')}
    // 2) Danh sách Tổ Văn phòng (chỉ sửa tổ, chức vụ, vai trò; không đụng mật khẩu, nhiệm vụ, điểm)
    const N=rows('NhanSu'),vp=x=>/van phong/.test(boDau(x.To)),d={},PU=[],TV=new Set(),thieu=[];
    N.filter(x=>vp(x)&&x.VaiTro!='admin'&&on(x)).forEach(x=>d[x.To]=(d[x.To]||0)+1);const To=Object.keys(d).sort((a,b)=>d[b]-d[a])[0]||'Tổ Văn phòng';
    if(MC<'2026-12-27b'){TO_VP.forEach(([ten,cv,tt])=>{const M=N.filter(x=>x.VaiTro!='admin'&&boDau(x.HoTen)==boDau(ten)),A=M.length>1?M.filter(on):M;
      if(A.length!=1){thieu.push(ten+(A.length?' (có '+A.length+' tài khoản trùng tên)':' (chưa có tài khoản)'));return}
      const t=A[0],cu=[t.To,t.ChucVu,t.VaiTro].join(' | ');TV.add(t.Ma);t.To=To;t.ChucVu=cv;if(tt)t.VaiTro='head';else if(t.VaiTro=='head')t.VaiTro='staff';
      if([t.To,t.ChucVu,t.VaiTro].join(' | ')!=cu){PU.push([t._r,t]);lg('HỆ THỐNG','Cập nhật Tổ Văn phòng',t.Ma+' '+t.HoTen+': '+cv+(tt?' (vai trò Tổ trưởng)':'')+'; trước đó: '+cu)}
      if(!on(t))thieu.push(ten+' (tài khoản đang ngừng hoạt động)')});
    putMany('NhanSu',PU);kq.push('Tổ Văn phòng: '+TV.size+'/'+TO_VP.length+' người đúng danh sách, đã sửa '+PU.length+' tài khoản');
    {const tt=N.filter(x=>TV.has(x.Ma)&&x.VaiTro=='head');kq.push(tt.length?'Tổ trưởng: '+tt.map(x=>x.HoTen+' ('+x.Ma+')').join(', '):'CHƯA có Tổ trưởng')}
    if(thieu.length)kq.push('CẦN XỬ LÝ trong Quản trị → Tài khoản: '+thieu.join(', '));
    {const n=N.filter(x=>x.To==To&&!TV.has(x.Ma)&&x.VaiTro!='admin'&&on(x));if(n.length)kq.push('Đang ở Tổ Văn phòng nhưng không có trong danh sách (giữ nguyên): '+n.map(x=>x.HoTen+' - '+x.ChucVu+(x.VaiTro=='head'?' - ĐANG LÀ TỔ TRƯỞNG':'')).join(', '))}}
    // 2b) Danh sách Chi đoàn: chỉ ghi cột Doan, không đổi tổ, chức vụ, vai trò
    {const N2=rows('NhanSu'),W=[],no=[],tt=[];let d=0;DS_DOAN.forEach(([ten,cv,tr])=>{const M=N2.filter(x=>x.VaiTro!='admin'&&boDau(x.HoTen)==boDau(ten)),A=M.length>1?M.filter(on):M;
        if(A.length!=1){no.push(ten+(A.length?' (trùng tên '+A.length+' tài khoản)':' (chưa có tài khoản)'));return}const t=A[0];d++;if(tr&&t.VaiTro!='head')tt.push(t.HoTen);if(MC<'2026-12-27c'?t.Doan!==cv:!t.Doan){t.Doan=cv;W.push([t._r,t])}});
      putMany('NhanSu',W);if(W.length)lg('HỆ THỐNG','Gán nhiệm vụ Chi đoàn',W.map(x=>x[1].Ma+': '+DOAN[x[1].Doan]).join('; '));kq.push('Chi đoàn: '+d+'/'+DS_DOAN.length+' người đã gán');
      if(no.length)kq.push('CẦN XỬ LÝ (Chi đoàn): '+no.join(', '));if(tt.length)kq.push('LƯU Ý: danh sách ghi là tổ trưởng chuyên môn nhưng tài khoản chưa có vai trò Tổ trưởng: '+tt.join(', '))}
    // 2c) Bản 27c từng tách DV01-DV03 và giao Bí thư duyệt -> gộp về một nhóm, trả về đúng cấp chấm duyệt; không đụng tiến độ, chất lượng đã chấm
    if(MC=='2026-12-27c'){drop('CongViec');const NS=rows('NhanSu'),bt=(NS.find(x=>x.Doan=='BT')||{}).Ma,W=[];rows('CongViec').forEach(x=>{if(!/^DV0[123]$/.test(String(x.MaKPI||''))||x.Nguon=='giao')return;const t=NS.find(n=>n.Ma==x.Ma);if(!t)return;const cu=JSON.stringify(x),ld=lead(t);
        x.MaKPI='DV01';if(bt&&bt!=t.Ma&&ld!=bt){if(x.ChamTD==bt&&!x.TienDo)x.ChamTD=ld;if(x.ChamCL==bt&&!x.ChatLuong)x.ChamCL=ld}
        if(x.DM=='Chờ Bí thư Chi đoàn duyệt'){const co=v=>NS.some(n=>on(n)&&n.VaiTro==v&&n.Ma!=t.Ma&&(v!='head'||n.To==t.To));x.DM=['staff','council'].includes(t.VaiTro)&&co('head')?'Chờ tổ trưởng duyệt':t.VaiTro=='head'&&co('vice')?'Chờ Phó Hiệu trưởng duyệt':'Chờ Hiệu trưởng phê duyệt'}
        if(JSON.stringify(x)!=cu)W.push([x._r,x])});putMany('CongViec',W);if(W.length)kq.push('đã gộp '+W.length+' nhiệm vụ Chi đoàn đăng ký trước đó')}
    // 3) Cấu hình vị trí việc làm từng bị lưu thiếu mã kỳ -> gắn lại vào kỳ hiện tại nếu người đó chưa có cấu hình
    const C=rows('CauHinhKPI'),co=new Set(C.filter(x=>x.Ky==CUR_DEFAULT).map(x=>x.Ma)),S={};C.filter(x=>!String(x.Ky||'').trim()).forEach(x=>S[x.Ma]=x);
    const G=Object.values(S).filter(x=>!co.has(x.Ma));putMany('CauHinhKPI',G.map(x=>[x._r,Object.assign(x,{Ky:CUR_DEFAULT})]));if(G.length)kq.push('đã khôi phục '+G.length+' cấu hình vị trí việc làm thiếu mã kỳ');
    prop.setProperty('MIG',MIGV);try{cache.put('MIG',MIGV,TTL)}catch(e){}_dk=null;flush();bump();return kq.join('; ')}
  finally{L.releaseLock()}}
