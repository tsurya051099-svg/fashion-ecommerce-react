import { useState } from "react";
import boots from "./assets/boots.jpg";
import outfit from "./assets/outfit.jpg";
import purse from "./assets/purse.jpg";

import {
  Button,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

function App() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");

  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.name === product.name
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const increaseQuantity = (index) => {
    setCart(
      cart.map((item, i) =>
        i === index
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (index) => {
    setCart(
      cart.map((item, i) =>
        i === index && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const placeOrder = () => {
    if (!name || !phone || !address) {
      alert("Please fill all details");
      return;
    }

    setOrderPlaced(true);

    setCart([]);
    setShowCheckout(false);
    setName("");
    setPhone("");
    setAddress("");
    setPayment("Cash on Delivery");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <nav className="flex flex-col gap-4 bg-black px-5 py-5 text-white sm:flex-row sm:items-center sm:justify-between">

        <h1 className="text-2xl font-bold">
          FASHION STORE
        </h1>

        <div className="flex gap-4 text-sm sm:gap-6 sm:text-base">
          <button className="transition duration-300 hover:text-orange-400">
  Home
</button>

<button className="transition duration-300 hover:text-orange-400">
  Products
</button>

<button className="transition duration-300 hover:text-orange-400">
  Cart (
  {cart.reduce(
    (total, item) => total + item.quantity,
    0
  )}
  )
</button>
        </div>

      </nav>


      {/* PRODUCTS */}
      <div className="bg-orange-400 px-8 py-12">

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">


          {/* PRODUCT 1 */}
          <div className="rounded-3xl bg-green-300 p-6 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

            <div className="mb-5 flex h-64 items-center justify-center overflow-hidden rounded-3xl bg-green-200 transition duration-300 hover:scale-105">
              <img
  src={outfit}
  alt="Cool Outfit"
  className="h-56 w-full object-contain"
/>
            </div>

            <Typography variant="h6" className="font-bold">
              COOL OUTFIT
            </Typography>

            <Typography variant="h6" className="my-2 font-bold">
              $80
            </Typography>

            <Button
              variant="contained"
              onClick={() =>
                addToCart({
                  name: "COOL OUTFIT",
                  price: 80,
                  image: outfit,
                })
              }
              sx={{
                backgroundColor: "black",
                borderRadius: "999px",
                padding: "10px 24px",
                fontWeight: "bold",
              }}
            >
              ADD TO CART
            </Button>

          </div>


          {/* PRODUCT 2 */}
          <div className="rounded-3xl bg-green-300 p-6 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

            <div className="mb-5 flex h-64 items-center justify-center overflow-hidden rounded-3xl bg-green-200 transition duration-300 hover:scale-105">
              <img
  src={boots}
  alt="All White"
  className="h-56 w-full object-contain"
/>
            </div>

            <Typography variant="h6" className="font-bold">
              ALL WHITE
            </Typography>

            <Typography variant="h6" className="my-2 font-bold">
              $100
            </Typography>

            <Button
              variant="contained"
              onClick={() =>
                addToCart({
                  name: "ALL WHITE",
                  price: 100,
                  image: boots,
                })
              }
              sx={{
                backgroundColor: "black",
                borderRadius: "999px",
                padding: "10px 24px",
                fontWeight: "bold",
              }}
            >
              ADD TO CART
            </Button>

          </div>


          {/* PRODUCT 3 */}
          <div className="rounded-3xl bg-green-300 p-6 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

            <div className="mb-5 flex h-64 items-center justify-center overflow-hidden rounded-3xl bg-green-200 transition duration-300 hover:scale-105">
              <img
  src={purse}
  alt="Flower Purse"
  className="h-56 w-full object-contain"
/>
            </div>

            <Typography variant="h6" className="font-bold">
              FLOWER PURSE
            </Typography>

            <Typography variant="h6" className="my-2 font-bold">
              $50
            </Typography>

            <Button
              variant="contained"
              onClick={() =>
                addToCart({
                  name: "FLOWER PURSE",
                  price: 50,
                  image: purse,
                })
              }
              sx={{
                backgroundColor: "black",
                borderRadius: "999px",
                padding: "10px 24px",
                fontWeight: "bold",
              }}
            >
              ADD TO CART
            </Button>

          </div>

        </div>


        {/* CART */}
        <div className="mx-auto mt-12 max-w-5xl rounded-3xl bg-white p-8">

          <h2 className="mb-6 text-3xl font-bold">
            Shopping Cart
          </h2>

          {cart.length === 0 ? (

            <p className="text-gray-500">
              Your cart is empty.
            </p>

          ) : (

            <>
              {cart.map((item, index) => (

                <div
                  key={index}
                  className="mb-4 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-gray-100 p-5"
                >

                  <div className="flex items-center gap-4">

                    <img
  src={item.image}
  alt={item.name}
  className="h-16 w-16 rounded-xl object-contain"
/>

                    <div>
                      <h3 className="font-bold">
                        {item.name}
                      </h3>

                      <p>
                        ${item.price}
                      </p>
                    </div>

                  </div>


                  <div className="flex items-center gap-3">

                    <Button
                      variant="contained"
                      onClick={() => decreaseQuantity(index)}
                    >
                      −
                    </Button>

                    <span className="text-xl font-bold">
                      {item.quantity}
                    </span>

                    <Button
                      variant="contained"
                      onClick={() => increaseQuantity(index)}
                    >
                      +
                    </Button>

                  </div>


                  <p className="font-bold">
                    ${item.price * item.quantity}
                  </p>


                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => removeItem(index)}
                  >
                    REMOVE
                  </Button>

                </div>

              ))}


              {/* TOTAL */}
              <div className="mt-8 flex items-center justify-between border-t pt-6">

                <h2 className="text-2xl font-bold">
                  Total: ${totalPrice}
                </h2>

                <Button
                  variant="contained"
                  onClick={() => setShowCheckout(true)}
                  sx={{
                    backgroundColor: "black",
                    padding: "12px 30px",
                    fontWeight: "bold",
                  }}
                >
                  CHECKOUT
                </Button>

              </div>

            </>

          )}

        </div>

        {orderPlaced && (
  <div className="mx-auto mt-10 max-w-2xl rounded-3xl bg-white p-10 text-center shadow-2x1">

    <div className="mb-6 text-7xl">
      🎉
    </div>

    <h2 className="mb-3 text-3xl font-bold text-green-600">
      Order Placed Successfully!
    </h2>

    <p className="mb-2 text-gray-600">
      Thank you, {name}!
    </p>

    <p className="mb-2 font-semibold">
      Payment: {payment}
    </p>

    <p className="mb-6 text-xl font-bold">
      Total Amount: ${totalPrice}
    </p>

    <Button
      variant="contained"
      onClick={() => setOrderPlaced(false)}
      sx={{
        backgroundColor: "black",
        padding: "12px 30px",
        fontWeight: "bold",
      }}
    >
      CONTINUE SHOPPING
    </Button>

  </div>
)}


        {/* CHECKOUT */}
        {showCheckout && (

          <div className="mx-auto mt-10 max-w-2xl rounded-3xl bg-white p-8 shadow-xl">

            <h2 className="mb-2 text-center text-3xl font-bold">
  Checkout
</h2>

<p className="mb-8 text-center text-gray-500">
  Complete your details to place your order
</p>

            <div className="flex flex-col gap-5">

              <TextField
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                fullWidth
              />

              <TextField
                label="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                fullWidth
              />

              <TextField
                label="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                multiline
                rows={4}
                fullWidth
              />


              {/* PAYMENT */}
              <FormControl fullWidth>

                <InputLabel>
                  Payment Method
                </InputLabel>

                <Select
                  value={payment}
                  label="Payment Method"
                  onChange={(e) => setPayment(e.target.value)}
                >

                  <MenuItem value="Cash on Delivery">
                    Cash on Delivery
                  </MenuItem>

                  <MenuItem value="UPI">
                    UPI
                  </MenuItem>

                  <MenuItem value="Card">
                    Card
                  </MenuItem>

                </Select>

              </FormControl>


              <div className="flex items-center justify-between">

                <h3 className="text-xl font-bold">
                  Amount: ${totalPrice}
                </h3>

                <Button
                  variant="contained"
                  onClick={placeOrder}
                  sx={{
                    backgroundColor: "black",
                    padding: "12px 25px",
                    fontWeight: "bold",
                  }}
                >
                  PLACE ORDER
                </Button>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default App;