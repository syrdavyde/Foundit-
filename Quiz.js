function getMonthName(monthnumber){
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];
    
    if (monthnumber >= 1 && monthnumber<= 12){
        return months[monthnumber - 1];

    }else {
        return "Invalid Month";
    }
}
module.exports = getMonthName;