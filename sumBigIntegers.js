/*
 Створіть функцію sumBigIntegers, яка приймає два рядки (numStr1 та numStr2), що представляють великі числа.
 Функція повинна перетворити ці рядки на BigInt і повернути їх суму.

 console.log(sumBigIntegers('9007199254740991', '9007199254740991')); // виводить 18014398509481982n
*/

function sumBigIntegers(numStr1, numStr2) {   //обьявление функции с именем sumBigIntegers
  return BigInt(numStr1) + BigInt(numStr2);   //преобразование рядеов на BigInt и одновременно суммирование
}

console.log(sumBigIntegers('9007199254740991', '9007199254740991'));   //отображение результата 18014398509481982n