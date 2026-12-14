export function lowerCase(a: string){
    if(typeof a !== 'string'){
        throw new Error('a string should be provided')
    }
    return a.toLocaleLowerCase();
}