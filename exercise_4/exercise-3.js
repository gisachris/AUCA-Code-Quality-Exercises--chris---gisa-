/*
In this kata, your goal is to write a function which will reverse the vowels in a string. Any characters which are not vowels should remain in their original position. Here are some examples:

"Hello!" => "Holle!"
"Tomatoes" => "Temotaos"
"Reverse Vowels In A String" => "RivArsI Vewols en e Streng"
*/

function reverseVowels(str) {
    const vowels = 'aeiouAEIOU'
    const chars = str.split('')
    let left = 0, right = chars.length - 1
    
    while (left < right) {
        if (!vowels.includes(chars[left])) left++
        else if (!vowels.includes(chars[right])) right--
        else {
            [chars[left], chars[right]] = [chars[right], chars[left]]
            left++
            right--
        }
    }
    return chars.join('')
}