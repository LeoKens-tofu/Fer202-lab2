export const Menu = () => {
  // Mảng dữ liệu chứa danh sách Pizza để render tự động
  const pizzaList = [
    {
      id: 1,
      name: "Margherita Pizza",
      image: "menu1.jpg",
      oldPrice: "$40.00",
      price: "$24.00",
      badge: "SALE",
    },
    {
      id: 2,
      name: "Mushroom Pizza",
      image: "menu2.jpg",
      price: "$25.00",
      badge: null, // Không có nhãn
    },
    {
      id: 3,
      name: "Hawaiian Pizza",
      image: "menu3.jpg",
      price: "$30.00",
      badge: "NEW",
    },
    {
      id: 4,
      name: "Pesto Pizza",
      image: "menu4.jpg",
      oldPrice: "$50.00",
      price: "$30.00",
      badge: "SALE",
    },
  ];

  return (
    <section className="menu-section py-5 bg-custom-dark text-white">
      <div className="container">
        {/* Tiêu đề khối */}
        <h2 className="fs-2 mb-4">Our Menu</h2>

        {/* Lưới sản phẩm: hiển thị 4 cột trên màn hình lớn, 2 cột trên tablet, 1 cột trên điện thoại */}
        <div className="row g-4 .inner-menu">
          {pizzaList.map((pizza) => (
            <div key={pizza.id} className="col-12 col-md-6 col-lg-3">
              <div className="card h-100 border-1 rounded-0 position-relative">
                {pizza.badge && (
                  <span className="position-absolute top-0 start-0 bg-warning fw-bold px-3 py-1">
                    {pizza.badge}
                  </span>
                )}

                {/* Hình ảnh Pizza */}
                <img
                  src={pizza.image}
                  className="rounded-0"
                  alt={pizza.name}
                />

                {/* Nội dung Card */}
                <div className="d-flex flex-column justify-content-between p-3">
                  <div>
                    <h5 className="fw-normal fs-5 mb-2">
                      {pizza.name}
                    </h5>
                    
                    {/* Giá tiền */}
                    <div className="mb-3">
                      {pizza.oldPrice && (
                        <span className="text-decoration-line-through me-2 small">
                          {pizza.oldPrice}
                        </span>
                      )}
                      <span className="text-warning-custom fw-bold">
                        {pizza.price}
                      </span>
                    </div>
                  </div>

                  {/* Nút Buy */}
                  <button className="btn btn-dark-custom w-100 rounded-0 py-2">
                    Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};