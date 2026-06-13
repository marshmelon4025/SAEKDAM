// --------------------(슬라이드)--------------------
var slide = $(".slide img");
var sno = 0;
var eno = slide.length - 1;

var timer = setInterval(autoslide, 3500);

function autoslide() {
  $(slide[sno]).stop().animate({ left: "-100%" }, 1000, 
    function(){ $(this).css({ left: "100%" }); });

  sno++;
  if (sno > eno) {
    sno = 0;
  }

  $(slide[sno]).stop().animate({ left: "0%" }, 1000);
}



// --------------------(체크박스 전체선택)--------------------
//체크박스 부분은 작동이 잘 안되서 인터넷 자료와 ai에게 도움을 받았습니다.

const agreeAll = document.getElementById("agreeAll");
const agrees = document.querySelectorAll(".agree");

agreeAll.addEventListener("change", function() {
    agrees.forEach(function(item) {
        item.checked = agreeAll.checked;
    });
});



