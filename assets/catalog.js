// Preview assortment. Confirm these items and prices with the shop before publishing.
const categories = {
  machines: 'เครื่องจักรเกษตร',
  pumps: 'เครื่องสูบน้ำ',
  sprayers: 'เครื่องพ่นยา',
  cutting: 'เครื่องมือตัด',
  watering: 'อุปกรณ์ให้น้ำ',
  garden: 'เครื่องมือทำสวน'
};

const products = [
  {
    id: 'tiller', category: 'machines', name: 'เครื่องพรวนดินแบบเดินตาม', price: 12500,
    image: 'assets/tiller.webp', description: 'ใช้พรวนดินและเตรียมแปลงผักก่อนปลูก แจ้งขนาดแปลงและสภาพดินเพื่อสอบถามรุ่นที่เหมาะกับงาน'
  },
  {
    id: 'pump', category: 'pumps', name: 'เครื่องสูบน้ำเบนซิน', price: 3900,
    image: 'assets/pump.webp', description: 'ใช้สูบน้ำจากบ่อหรือคลองเข้าแปลง เหมาะกับพื้นที่ที่ไม่มีไฟฟ้า แจ้งขนาดท่อและระยะส่งน้ำเมื่อติดต่อร้าน'
  },
  {
    id: 'sprayer', category: 'sprayers', name: 'ถังพ่นยาแบบสะพายหลัง', price: 850,
    image: 'assets/sprayer.webp', description: 'ถังสะพายหลังพร้อมก้านพ่นสำหรับเดินฉีดพ่นตามแนวแปลง สอบถามความจุถังและชนิดหัวพ่นที่มีจำหน่ายได้ที่ร้าน'
  },
  {
    id: 'saw', category: 'cutting', name: 'เลื่อยยนต์เบนซิน', price: 4500,
    image: 'assets/saw.webp', description: 'เลื่อยโซ่สำหรับตัดไม้ในสวน แจ้งขนาดกิ่งหรือท่อนไม้ที่ต้องการตัดเพื่อสอบถามความยาวบาร์และรุ่นที่มีจำหน่าย'
  },
  {
    id: 'hose', category: 'watering', name: 'สายยางพร้อมหัวฉีดน้ำ', price: 490,
    image: 'assets/hose.webp', description: 'สายยางพร้อมข้อต่อและหัวฉีดแบบบีบมือ ใช้รดน้ำต้นไม้และล้างอุปกรณ์หลังทำสวน'
  },
  {
    id: 'shears', category: 'garden', name: 'กรรไกรตัดกิ่ง', price: 290,
    image: 'assets/shears.webp', description: 'กรรไกรใบมีดโค้งสำหรับตัดแต่งกิ่งสดขนาดเล็ก มีสปริงช่วยเปิดด้ามหลังตัด'
  },
  {
    id: 'chopper', category: 'machines', name: 'เครื่องสับหญ้าอาหารสัตว์', price: 15900,
    image: 'assets/chopper.webp', description: 'ใช้สับหญ้าเป็นชิ้นเล็กสำหรับเตรียมอาหารสัตว์ แจ้งปริมาณหญ้าที่ใช้ต่อวันเพื่อสอบถามขนาดเครื่อง'
  },
  {
    id: 'submersible', category: 'pumps', name: 'ปั๊มน้ำไฟฟ้าแบบจุ่ม', price: 2190,
    image: 'assets/submersible.webp', description: 'ปั๊มน้ำสำหรับสูบน้ำจากบ่อหรือถังพักน้ำ แจ้งความลึกของบ่อและระยะส่งน้ำเพื่อให้ร้านช่วยเลือกรุ่น'
  },
  {
    id: 'mister', category: 'sprayers', name: 'กระบอกฉีดน้ำแรงดัน', price: 150,
    image: 'assets/mister.webp', description: 'กระบอกฉีดน้ำแบบปั๊มมือพร้อมหัวพ่น ใช้พ่นละอองน้ำให้ต้นกล้าหรือไม้กระถาง'
  },
  {
    id: 'trimmer', category: 'cutting', name: 'เครื่องตัดแต่งพุ่มไม้ไร้สาย', price: 2850,
    image: 'assets/trimmer.webp', description: 'เครื่องเล็มแนวรั้วและตัดแต่งพุ่มไม้ ใช้แบตเตอรี่ สอบถามรุ่นแบตเตอรี่และอุปกรณ์ในชุดได้ที่ร้าน'
  },
  {
    id: 'sprinkler', category: 'watering', name: 'หัวสปริงเกลอร์ทองเหลือง', price: 100,
    image: 'assets/sprinkler.webp', description: 'หัวกระจายน้ำสำหรับต่อเข้ากับระบบน้ำในแปลงปลูก แจ้งขนาดเกลียวท่อและระยะห่างระหว่างหัวจ่ายเมื่อติดต่อร้าน'
  },
  {
    id: 'garden-set', category: 'garden', name: 'ชุดเครื่องมือทำสวน 3 ชิ้น', price: 250,
    image: 'assets/garden-set.webp', description: 'ชุดด้ามไม้มีช้อนปลูก ส้อมพรวน และเสียมมือ ใช้พรวนดินในกระถางและย้ายต้นกล้าลงแปลง'
  }
];
