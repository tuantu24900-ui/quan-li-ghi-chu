const starterNotes = [
 {id:1,title:"Ôn tập HTML và CSS",category:"study",content:"Ôn lại cấu trúc HTML, các thẻ cơ bản, cách sử dụng CSS để định dạng màu sắc, bố cục và giao diện website.",important:true,date:"2026-12-02"},
 {id:2,title:"Kế hoạch học JavaScript",category:"study",content:"Mỗi ngày dành 45 phút học biến, kiểu dữ liệu, câu điều kiện, vòng lặp và hàm trong JavaScript.",important:true,date:"2026-12-02"},
 {id:3,title:"Bài tập môn CNTT 4.0",category:"study",content:"Hoàn thành thư viện tài liệu trên NotebookLM và xây dựng ứng dụng quản lý ghi chú cá nhân.",important:true,date:"2026-12-01"},
 {id:4,title:"Ý tưởng làm website cá nhân",category:"personal",content:"Tạo một website giới thiệu bản thân, kỹ năng, các dự án đã thực hiện và thông tin liên hệ.",important:false,date:"2026-12-01"},
 {id:5,title:"Việc cần làm trong tuần",category:"work",content:"Sắp xếp thời gian học tập, hoàn thành bài tập đúng hạn và kiểm tra lại các nội dung đã học.",important:false,date:"2026-11-30"},
 {id:6,title:"Tìm hiểu Git và GitHub",category:"study",content:"Học cách tạo repository, commit, push code và quản lý phiên bản source code trên GitHub.",important:true,date:"2026-11-30"},
 {id:7,title:"Mục tiêu tháng này",category:"personal",content:"Cải thiện kỹ năng lập trình web, chủ động thực hành và hoàn thành các bài tập trên lớp.",important:false,date:"2026-11-29"},
 {id:8,title:"Ghi nhớ kiến thức C++",category:"study",content:"Ôn tập biến, toán tử, câu lệnh if else, vòng lặp for, while và cách khai báo hàm.",important:false,date:"2026-11-29"},
 {id:9,title:"Chuẩn bị bài thuyết trình",category:"work",content:"Kiểm tra nội dung slide, chuẩn bị ví dụ minh họa và luyện tập trình bày rõ ràng, dễ hiểu.",important:false,date:"2026-11-28"},
 {id:10,title:"Thói quen tốt mỗi ngày",category:"personal",content:"Ngủ đủ giấc, vận động nhẹ, hạn chế sử dụng điện thoại khi học và dành thời gian đọc tài liệu.",important:false,date:"2026-11-28"}
];
let notes = JSON.parse(localStorage.getItem("notespace_notes") || "null") || starterNotes;
let currentFilter = "all", editingId = null;
const $ = id => document.getElementById(id);
const categoryNames = {study:"Học tập",work:"Công việc",personal:"Cá nhân"};
function save(){localStorage.setItem("notespace_notes",JSON.stringify(notes));render()}
function dateText(d){return new Date(d+"T00:00:00").toLocaleDateString("vi-VN")}
function render(){
 const q=$("searchInput").value.toLowerCase().trim();
 let shown=notes.filter(n=>(currentFilter==="all"||(currentFilter==="important"?n.important:n.category===currentFilter))&&(n.title+" "+n.content).toLowerCase().includes(q));
 const sort=$("sortSelect").value;
 shown.sort((a,b)=>sort==="az"?a.title.localeCompare(b.title,"vi"):sort==="oldest"?a.date.localeCompare(b.date):b.date.localeCompare(a.date));
 $("notesGrid").innerHTML=shown.map(n=>`<article class="note"><div class="note-top"><span class="tag ${n.category}">${categoryNames[n.category]}</span><span class="star">${n.important?"★":""}</span></div><h3>${escapeHTML(n.title)}</h3><p>${escapeHTML(n.content)}</p><div class="note-bottom"><span>${dateText(n.date)}</span><div class="actions"><button data-edit="${n.id}">Sửa</button><button data-delete="${n.id}">Xóa</button></div></div></article>`).join("");
 $("emptyState").classList.toggle("hidden",shown.length!==0);$("resultCount").textContent=shown.length+" ghi chú";
 $("totalCount").textContent=notes.length;$("importantCount").textContent=notes.filter(n=>n.important).length;
 $("todayCount").textContent=notes.filter(n=>n.date===new Date().toISOString().slice(0,10)).length;
}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openModal(note=null){
 editingId=note?note.id:null;$("modalTitle").textContent=note?"Chỉnh sửa ghi chú":"Tạo ghi chú";
 $("noteTitle").value=note?note.title:"";$("noteCategory").value=note?note.category:"study";
 $("noteContent").value=note?note.content:"";$("noteImportant").checked=note?note.important:false;
 $("modal").classList.remove("hidden");$("noteTitle").focus();
}
function closeModal(){$("modal").classList.add("hidden")}
$("addBtn").onclick=()=>openModal();$("closeModal").onclick=closeModal;$("cancelBtn").onclick=closeModal;
$("modal").onclick=e=>{if(e.target===$("modal"))closeModal()};
$("noteForm").onsubmit=e=>{e.preventDefault();const data={title:$("noteTitle").value.trim(),category:$("noteCategory").value,content:$("noteContent").value.trim(),important:$("noteImportant").checked,date:new Date().toISOString().slice(0,10)};
 if(!data.title||!data.content)return;
 if(editingId){notes=notes.map(n=>n.id===editingId?{...n,...data}:n)}else{data.id=Date.now();notes.unshift(data)}
 closeModal();save();
};
$("notesGrid").onclick=e=>{const edit=e.target.dataset.edit,del=e.target.dataset.delete;if(edit){openModal(notes.find(n=>n.id==edit))}if(del&&confirm("Bạn có chắc muốn xóa ghi chú này?")){notes=notes.filter(n=>n.id!=del);save()}};
document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));b.classList.add("active");currentFilter=b.dataset.filter;$("listTitle").textContent=({all:"Tất cả ghi chú",important:"Ghi chú quan trọng",study:"Ghi chú học tập",work:"Ghi chú công việc"})[currentFilter];render()});
$("searchInput").oninput=render;$("sortSelect").onchange=render;$("themeBtn").onclick=()=>document.body.classList.toggle("dark");
render();
