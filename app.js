function fun(mass, funDelEl) {
    for (let i = 0; i < mass.length; i++) {
        if (funDelEl(mass[i])) {
            mass.splice(i, 1);
            i--;
        }
    };
    return mass;
}

function funDelEl(num) {
    if (num < 7) {
        return true;
    }
    return false;
}