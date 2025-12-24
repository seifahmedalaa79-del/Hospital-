var header  = document.getElementById('header_arbic');
header.innerHTML = 
    `<img src="image/logo-aeh-ar.19536c0.svg" alt="logo" class="logoH1">
            <ul>
                <a href="index.html"><li>المنزل</li></a>
                <a href="section1.html"><li>من نحن</li></a>
                <a href="section2.html"><li>الخدمات</li></a>
                <a href="section.html"><li>الاطباء</li></a>
                <a href="sectionH.html"><li>حجز موعد</li></a>
                <a href="section4.html"><li>تواصل معنا</li></a>
                <a href="section5.html"><li>المدونة</li></a>
                <a href="section9.html"><li>الجوائز</li></a>
                <a href="sectionend.html"><li>الاسئلة</li></a>
            </ul>`;
//
var coll = document.getElementsByClassName("q");
var i;
for ( i = 0; i < coll.length; i++) {
    console.log(i);
coll[i].addEventListener("click", function() {
var next = this.nextElementSibling;
if (next.style.display === "none") {
next.style.display = "block";
}
else {
next.style.display = "none";
}});}
//
var book = document.getElementById('book');
var form = document.getElementById('form');
book.addEventListener('click', function(){
    form.style.display = 'block';
});
