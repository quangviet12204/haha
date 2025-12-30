import './Snow.css';

const Snow = () => {
  const currentMonth = new Date().getMonth(); 
  const isWinter = currentMonth === 11 || currentMonth === 0 || currentMonth === 1;

  if (!isWinter) return null;

  const snowflakes = Array.from({ length: 20 }); // ÍT TUYẾT HƠN

  return (
    <div className="snow">
      {snowflakes.map((_, i) => (
        <span
          key={i}
          style={{
            left: Math.random() * 100 + "vw",
            animationDuration: Math.random() * 5 + 6 + "s", // RƠI CHẬM ĐẸP
            animationDelay: Math.random() * 5 + "s",
            fontSize: Math.random() * 6 + 6 + "px" // nhỏ 6px - 12px
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
};

export default Snow;
