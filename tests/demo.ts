let str="abbaca";

function checkConsecutive(str:string){
    for(let i=0;i<str.length-1;i++){
        if(str[i]==str[i+1]){
            return true;
        }
    }
    
    return false
}
function removeConsecutive(str:string){
    let newstr=""
    for(let i=0;i<str.length;i++){
        if(str[i]==str[i+1]){
            i++;
        }
        else{
            newstr+=str[i]
        }

    }
    return newstr
}


let flag=true
while(flag){
str=removeConsecutive(str)
flag=checkConsecutive(str)
}
console.log(str)