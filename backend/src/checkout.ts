type ShippingType = "standard" | "express" | "pickup";
type CouponCode = "WELCOME10" | "SAVE50" | "NONE";

type productId = string | number;

type itemDetails = {
  product: productId;
  title: string;
  price: number;
};

type deliveryDetails = {
  address: string;
  coupon: CouponCode;
};

type ChechoutOrder = itemDetails &
  deliveryDetails & {
    status: ShippingType;
  };

function calculateFinalPrice(order: ChechoutOrder): number {
  let finelPrice: number = order.price;

  if (order.coupon === "WELCOME10") {
    finelPrice = finelPrice - 10;
  } else if (order.coupon === "SAVE50") {
    finelPrice = finelPrice - 50;
  }

  if (order.status === "express") {
    finelPrice = finelPrice + 100;
  } if (order.status === "pickup") {
    finelPrice = finelPrice - 2000; 
  }


  return finelPrice;
}


const myOrder: ChechoutOrder = {
  product: "PROD-101",
  title: "Mechanical Keyboard",
  price: 2500,
  address: "Kathmandu, Nepal",
  coupon: "WELCOME10",
  status: "pickup",
};

console.log(`Final price: Rs. ${calculateFinalPrice(myOrder)}`)