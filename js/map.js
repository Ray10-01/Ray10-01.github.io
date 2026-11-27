'use strict';

function staticMap() {
    var element = document.getElementById("map");
    element.innerHTML = "<img src=\"images/map.png\" alt=\"地図\">";
}

function googleMap() {
    var element = document.getElementById("map");
    element.innerHTML = "<iframe src=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d70956.19696213253!2d139.73734626792177!3d35.64700697342496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188c0d02d8064d%3A0xd11a5f0b379e6db7!2z55qH5bGF!5e0!3m2!1sja!2sjp!4v1795781238611!5m2!1sja!2sjp\" width=\"580\" height=\"380\" style=\"border:0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"strict-origin-when-cross-origin\"></iframe>";
}