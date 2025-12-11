const Array1 = [
  { code: 101, name: "AAA" },
  { code: 102, name: "BBB" },
  { code: 103, name: "CCC" },
];

const Array2 = [
  { code: 103, city: "Singapore" },
  { code: 102, city: "Tokyo" },
  { code: 101, city: "Bangkok" },
];

function mergeArray(input1, input2) {
  // สร้าง map จาก input2 เพื่อค้นหา city
  const city = new Map();
  for (const item of input2) {
    city.set(item.code, item);
  }

  // วนลูป input1 และรวมข้อมูล
  const mergedArray = input1.map((item) => {
    // ค้นหาข้อมูล city ที่ตรงกันโดยใช้ code
    const matchcity = city.get(item.code);

    // รวม code, name, city เข้าด้วยกัน
    return {
      code: item.code,
      name: item.name,
      // ดึงค่า city จาก map ที่ค้นพบ หรือกำหนดให้เป็น null หากไม่พบ
      city: matchcity ? matchcity.city : null,
    };
  });

  return mergedArray;
}

const Output = mergeArray(Array1, Array2);

console.log(Output);
