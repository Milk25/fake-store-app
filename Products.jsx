import React from "react";

const products = [
  {
    id: 1,
    name: "Fishing Rod",
    image:
      "https://saltwateredge.com/cdn/shop/products/odm_trio_clipped_rev_1_600x.jpg?v=1646672099",
    price: "$120",
    description: "Durable carbon fiber rod for beginners and pros.",
  },
  {
    id: 2,
    name: "Fishing Rod",
    image:
      "https://saltwateredge.com/cdn/shop/products/odm_jigster_600x.jpg?v=1628073991",
    price: "$489.00",
    description: "ODM Rod",
  },
  {
    id: 3,
    name: "Fishing Rod",
    image:
      "https://saltwateredge.com/cdn/shop/products/odm-rods-nxfx-1066-frontier_cf2923e2-e283-49b5-8ace-e267a584cd64_600x.jpg?v=1628005140",
    price: "502.96",
    description: "ODM Rod",
  },
  {
    id: 4,
    name: "Fishing Rod",
    image:
      "https://saltwateredge.com/cdn/shop/files/Screenshot2024-04-22at11.55.18AM_600x.png?v=1713801404",
    price: "$400.00",
    description: "ODM Rod",
  },

  {
    id: 5,
    name: "Fishing Rod",
    image:
      "https://www.themightyfish.com/cdn/shop/files/SNY03683.jpg?v=1742643684&width=1214",
    price: "$95",
    description: "Lightweight reel with smooth drag system.",
  },
  {
    id: 6,
    name: "Fishing Rod",
    image:
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRpLE5MLm8EU8PbnsMyiWLiTfKYHB_rN30qUogjZPzWhEg-bY95XubeL_z0-Xqg95Od7bLDRtuPFFvmKLe7a4qbCynqM5olJCdXHBYAUJ_BPmFfJE_O70hzaw",
    price: "$20",
    description: "",
  },
  {
    id: 7,
    name: "Tackle Bag",
    image:
      "https://saltwateredge.com/cdn/shop/products/ODM_Surfwave_2_row_600x.jpeg?v=1628006027",
    price: "$45",
    description: "Waterproof multi-compartment tackle box.",
  },
  {
    id: 8,
    name: "Tackle Bag",
    image:
      "https://www.meltontackle.com/media/catalog/product/cache/3b33f655f332776272e8ce6ea79c7638/s/h/shimano-borona-tackle-bag-2024-front-v2.jpg",
    price: "$245.00",
    description: "",
  },
  {
    id: 8,
    name: "Tackle Bag",
    image:
      "https://di2ponv0v5otw.cloudfront.net/posts/2022/05/01/626ed546bcbb52db42ef0b51/m_wp_626ed5adefd0e4e77845d9d7.webp",
    price: "$245.00",
    description: "",
  },
];

function Products() {
  return (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "10px",
            width: "250px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "10px" }}
          />
          <h3>{product.name}</h3>
          <p>{product.description || "No description available."}</p>
          <h4>{product.price}</h4>
        </div>
      ))}
    </div>
  )
}

export default Products;
