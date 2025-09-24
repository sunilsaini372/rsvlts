var gethidepass = $('#prdpassword').val();
var getpassword = localStorage.getItem(gethidepass);
if(gethidepass == getpassword){
       $('.prd_password-main').remove();
       $('main').removeClass('product_password');
       
     }
            // alert(gethidepass);
$('.submitpassword').click(function () {
    var enterpass = $('#enterpassword').val()
     // alert(enterpass);
     if(gethidepass == enterpass){
       localStorage.setItem(gethidepass, enterpass);
       setTimeout(function(){
         location.reload();
       },500)
     }else {
        if (enterpass == '') {
            // alert("Empty");
            $('.password_error').show();
            $('.password_error').text("Please enter password");
        } else {
            if (gethidepass !== enterpass) {
                // alert("Password does not match");
              $('.password_error').show();
              $('.password_error').text("Please enter valid password");
            }
        }
     }
})