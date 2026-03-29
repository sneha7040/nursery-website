

function sendOTP() {
    var checkPhone = $("#mobile").val();
    if (checkPhone.length >= 10 && checkPhone != null) {
        let setOTP = Math.floor(Math.random() * 9000 + 1000);
        
                $.ajax({
                    url: "../../setOTP.php",
                    method: "POST",
                    data: {
                        checkOTP: "checkOTP",
                        setOTP: setOTP
                    },
                    success: function(data) {
                        $("#smsStatus").html(data);
                    }
                })
    
        $.ajax({
                url: "https://omni.myctrlbox.com/fe/api/v1/send?username=genxeotp.trans&password=AKJ70&unicode=false&from=GENXED&to="+checkPhone+"&text="+setOTP+" is the OTP to complete your Genx Kids pre-school enquiry. Our expert will connect with you between 10 AM -  6 PM. Post verification. Genx Education&dltContentId=1707167784968641300",
                method: "GET",
                success: function(data) {
                    // $("#myAttendence").html(data);
                    alert(data);
                }
            });
            alert('Successfully Send Your OTP, Kindly Verify Your Number !');
    }else{
        alert('Kindly Enter Valid Mobile No !');
    }
    };
// Check OTP
    $(document).ready(function ($) {
        $("#fourth").change(function () {
          let ist = $("#ist").val();
          let sec = $("#sec").val();
          let third = $("#third").val();
          let fourth = $("#fourth").val();
          if (ist != null && sec != null && third != null && fourth != null) {
            let enteredOTP = ist + sec + third + fourth;
            $.ajax({
                url: "../../verifyOTP.php",
                method: "POST",
                data: {
                    enteredOTP: enteredOTP
                }, 
                success: function(data) {
                    alert(data);
                    $(".mySubmit").removeAttr("disabled");
                    $("#otpStatus").css("color", "#1a8754");
                    $(".otp-input").css("border-color", "#1a8754");
                    $("#smsStatus").html('<p class="text-center text-success">Successfully Verified</p>');
                }
            })
          } 
        });
      });
//  Submit franchise
    $(function() {
        $("#franchiseForm").on("submit", function(e) {
            e.preventDefault();
            $.ajax({
                type: "POST",
                url: "../../franchiseSystem.php",
                data: $("#franchiseForm").serialize(),
                success: function(data) {
                    alert(data);
                    $("#franchiseForm")[0].reset();
                    $("#smsStatus").html("");
                },
            });
        });
    });

    // Submit Contact 

    $(function() {
        $("#contactForm").on("submit", function(e) {
            e.preventDefault();
            $.ajax({
                type: "POST",
                url: "../../contactSystem.php",
                data: $("#contactForm").serialize(),
                success: function(data) {
                    alert(data);
                    $("#contactForm")[0].reset();
                    $("#smsStatus").html("");
                },
            });
        });
    });