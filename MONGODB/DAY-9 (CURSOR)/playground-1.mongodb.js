const arr = []
for (let i = 1; i <= 100; i++) {
    arr.push({ value: i })
}
const cursor = db.data.find().sort({ value: -1 }).skip(10).limit(15)
const result = cursor.toArray()
// console.log(result)

// paginatoin concept in descending order and ascending order by default
const pageNumner = 2
const pageSize = 15
const descendingpage = db.data.find().sort({ value: -1 }).skip((pageNumner - 1) * pageSize).limit(pageSize)
const ascendingpage = db.data.find().skip((pageNumner - 1) * pageSize).limit(pageSize)
console.log(ascendingpage)





