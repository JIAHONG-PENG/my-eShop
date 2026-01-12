DROP TABLE IF EXISTS Product;

CREATE TABLE Product (
    product_id SERIAL PRIMARY KEY,
    name TEXT,
    price NUMBER,
    image_url TEXT,
    rate NUMBER,
    weight NUMBER,
    brand TEXT,
    description TEXT
);

CREATE TABLE Order (
    order_id SERIAL PRIMARY KEY,
    time TIMESTAMP,
    amount NUMBER,
    product TEXT,
    customer SERIAL
);

CREATE TABLE Stock (
    stock_id SERIAL PRIMARY KEY,
    product_id SERIAL,
    quantity NUMBER
);

CREATE TABLE Customer (
    customer_id SERIAL PRIMARY KEY,
    name TEXT,
    email TEXT,
    address TEXT,
    phone TEXT
);