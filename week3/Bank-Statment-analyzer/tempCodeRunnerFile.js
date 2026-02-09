const date = data.sort(function(a,b){
    return new Date(a.Date) - new Date(b.Date);
})

console.log(date);