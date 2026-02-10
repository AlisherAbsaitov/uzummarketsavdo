import { FaHeart, FaCheckCircle, FaShoppingCart } from "react-icons/fa";
import { axiosInstanse } from "../api/axios";
import React, { useEffect, useState } from "react";

export default function ProductCard() {
  const [products, setProducts] = useState([]);

  const [likeIdProduct, setLikeIDProudct] = useState(
    JSON.parse(localStorage.getItem("likeIdProducts")) || []
  );
  const [likeProducts, setLikeProudcts] = useState(
    JSON.parse(localStorage.getItem("likeProducts")) || []
  );

  console.log(likeIdProduct);
  console.log(likeProducts);

  // like product fn
  const likeProduct = (product) => {
    let updateLikeIDProducts = [...likeIdProduct];
    let updateLikeProducts = [...likeProducts];

    if (updateLikeIDProducts.includes(product.productId)) {
      updateLikeIDProducts = updateLikeIDProducts.filter((value) => {
        return value != product.productId;
      });

      updateLikeProducts = updateLikeProducts.filter((value) => {
        return value.productId != product.productId;
      });
    } else {
      updateLikeIDProducts.push(product.productId);
      updateLikeProducts.push(product);
    }

    setLikeIDProudct(updateLikeIDProducts);
    setLikeProudcts(updateLikeProducts);

    localStorage.setItem(
      "likeIdProducts",
      JSON.stringify(updateLikeIDProducts)
    );
    localStorage.setItem("likeProducts", JSON.stringify(updateLikeProducts));
  };

  // getProducts
  const getProducts = async () => {
    try {
      let response = await axiosInstanse.get("/main/");
      setProducts(response.data.payload);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <React.Fragment>
      {products.length == 0 ? (
        <p className="text-center text-[30px] font-extralight italic">
          Loading...
        </p>
      ) : (
        <div>
          {products.map((value, index) => {
            return (
              <div key={index}>
                <h3 className="text-[35px] font-bold mb-6.25">{value.title}</h3>
                <ul className="flex gap-5 flex-wrap">
                  {value.productList.map((product, index) => {
                    return (
                      <li
                        key={index}
                        className="w-70 bg-white rounded-2xl shadow-md relative font-sans overflow-hidden"
                      >
                        {/* Image */}
                        <div className="bg-gray-100 rounded-xl flex relative justify-center">
                          <img
                            src={product.image}
                            alt="Huggies"
                            className="h-40 w-full object-cover "
                          />

                          {/* Heart icon */}

                          {likeIdProduct.includes(product.productId) ? (
                            <button className="absolute top-4 right-4 text-red-400 ">
                              <FaHeart
                                size={20}
                                onClick={() => likeProduct(product)}
                              />
                            </button>
                          ) : (
                            <button className="absolute top-4 right-4 text-gray-400 ">
                              <FaHeart
                                size={20}
                                onClick={() => likeProduct(product)}
                              />
                            </button>
                          )}

                          {/* Badges */}
                          <div className="flex items-center gap-2 mt-3 bottom-2.5 left-2.5 text-xs font-semibold absolute">
                            <span className="flex items-center gap-1 text-green-600">
                              <FaCheckCircle /> ORIGINAL
                            </span>
                            <span className="bg-pink-100 text-pink-600 px-2 py-1 rounded-full">
                              ARZON NARX KAFOLATI
                            </span>
                          </div>
                        </div>

                        {/* Prices */}
                        <div className="p-4">
                          <div className="mt-3">
                            <div className="text-purple-600 font-bold text-lg">
                              {product.sellPrice}
                            </div>
                            <div className="text-gray-400 line-through text-sm">
                              {product.fullPrice}
                            </div>
                            <div className="inline-block mt-1 bg-yellow-300 text-black text-sm font-semibold px-2 py-1 rounded">
                              {/* {product.badges[0].text} */}
                            </div>
                          </div>

                          {/* Title */}
                          <p className="mt-3 text-sm text-gray-800 leading-snug h-[38.5px] overflow-hidden">
                            {product.title}
                          </p>

                          {/* Rating */}
                          <div className="mt-2 text-sm text-gray-600">
                            ⭐ {product.rating}{" "}
                            <span className="text-gray-400">
                              ({product.reviewsQuantity} sharhlar)
                            </span>
                          </div>

                          {/* Button */}
                          <button className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold">
                            <FaShoppingCart />
                            Ertaga
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </React.Fragment>
  );
}
