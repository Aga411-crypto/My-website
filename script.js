emailjs.init("nH5UTgQgYZXTcz0ow");
function подробнее (){
    document.getElementById("model").style.display ="flex"
}
function ок(){
    document.getElementById("model").style.display = "none"
}
function открыть(){
    document.getElementById("акуратность").style.display = "flex"
}
function clos(){
    document.getElementById("акуратность").style.display = "none"
}
function показать(){
    document.getElementById("help").style.display = "flex"
    
}
function can(){
    document.getElementById("help").style.display="none"
}

function заказать(){
    document.getElementById("путь").style.display="flex"
}
function заказ(){
    
    
    document.getElementById("путь").style.display="none"
    emailjs.send("service_f29rsif", "template_7df7xuq", {
        name:
        document.getElementById("name").value
        ,
        email:
        document.getElementById("email").value
        ,
        message:
        document.getElementById("message").value
})
    .then(function(){
        alert("Ваша заявка успешно отправленна !");
    })
    .catch(function(error){
        alert("Ошибка!!!");
        console.log(error);
    });
}

function Агабей() {
    let count=
    Number(localStorage.getItem("reviews"));
    if (isNaN(count)){
        count = 0;
    }
    if (count >= 3){
        alert("Вы уже отправили максимальное количество отзывов!!");
        return;
    }
    let name = document.getElementById("name").value;
    let mail = document.getElementById("mail").value;
    let description = document.getElementById("opisanie").value;
    let star = document.getElementById("zvezda").value;


    emailjs.send("service_f29rsif", "template_croo3jg", {

        name: name,
        email: mail,
        review: description,
        stars: star

    })

    .then(() => {

        alert("Отзыв отправлен!");
        count++;
        localStorage.setItem("reviews", count)
    document.getElementById("name").value="";
    document.getElementById("mail").value="";
    document.getElementById("opisanie").value="";
    document.getElementById("zvezda").selectedIndex=0;
    })

    .catch((error) => {

        console.log(error);

        alert("Ошибка!");

    });

}
function посмотреть(){
    document.getElementById("фотографии").style.display="flex"
}
function оке(){
    document.getElementById("фотографии").style.display="none"
}
function креcтя(){
    document.getElementById("путь").style.display="none"
}