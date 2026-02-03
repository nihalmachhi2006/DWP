const n = [1,2,3,4,5,6,7,8]
// Target = 6;

const twosum = function(n,target){
    let i = 0;
    let j = n.lenght - 1;

    while(i>j){
        let sum = n[i]+n[j]
        if(sum === target){
            return [i,j]
        }
        else if(sum > target){
            j--;
        }
        else{
            i++
        }
    }
    return null;
}


