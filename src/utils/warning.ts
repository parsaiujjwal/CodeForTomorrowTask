export const getWarning = (temp:number)=>{
    const round = Math.round(temp)
    if(round > 35 ) return "High Temperature warning";
    if(round < 5 ) return "Low Temperature warning"
    return null;
}