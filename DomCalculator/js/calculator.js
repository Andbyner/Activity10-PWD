var answer;
function init()
{
    answer = document.getElementById("ans").firstChild;
    CompositionEvent("uin");
}

function comp(id)
{
    var e1 = document.getElementById(id);
    var res = eval(e1.value);
    answer.data = res;
}