function updateClock() {
    var date = new Date();
    var h = date.getHours();
    var m = date.getMinutes();
    var s = date.getSeconds();

    // Add leading zeros to minutes and seconds if they are less than 10
    m = (m < 10 ? '0' : '') + m;
    s = (s < 10 ? '0' : '') + s;
    var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    var day = days[date.getDay()];
    var dayNumber = date.getDate() ;
    var month = date.getMonth() + 1;
    var year = date.getFullYear();
    dayNumber = (dayNumber < 10 ? '0' : '') + dayNumber;
    month = (month < 10 ? '0' : '') + month;
    var dateString = day + ", " + dayNumber + "/" + month + "/" + year;
    document.getElementById("clock").innerHTML = h + ":" + m + ":" + s + "<br>" + dateString;
}
setInterval(updateClock, 1000);
updateClock(); 
