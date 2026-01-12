DROP TABLE IF EXISTS Order_items;
DROP TABLE IF EXISTS Stock;
DROP TABLE IF EXISTS Product_category;
DROP TABLE IF EXISTS Category;
DROP TABLE IF EXISTS Product;
DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Customer;

CREATE TABLE Product (
    product_id SERIAL PRIMARY KEY,
    name TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url TEXT,
    rate FLOAT,
    weight INT,
    brand TEXT,
    description TEXT
);

CREATE TABLE Category (
    category_id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE
);

CREATE TABLE Product_category (
    product_id BIGINT UNSIGNED,
    category_id BIGINT UNSIGNED,
    PRIMARY KEY (product_id, category_id),
    FOREIGN KEY (product_id) REFERENCES product(product_id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES category(category_id) ON DELETE CASCADE
);

CREATE TABLE Customer (
    customer_id SERIAL PRIMARY KEY,
    name TEXT,
    email TEXT,
    address TEXT,
    phone TEXT
);

CREATE TABLE Orders (
    order_id SERIAL PRIMARY KEY,
    total_price DECIMAL(10,2) NOT NULL,
    customer_id BIGINT UNSIGNED,
    order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
);

CREATE TABLE Order_items (
    order_item_id SERIAL PRIMARY KEY,
    order_id BIGINT UNSIGNED,
    product_id BIGINT UNSIGNED,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL, 
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES product(product_id)
);


CREATE TABLE Stock (
    stock_id SERIAL PRIMARY KEY,
    product_id BIGINT UNSIGNED,
    quantity INT,
    FOREIGN KEY (product_id) REFERENCES Product(product_id)
);

INSERT INTO Product (name, price, image_url, rate, weight, brand, description)
VALUES ('Sample Product', 19.99, 'https://rest.binshops.com/c/4-small_default/men.jpg', 4.5, 100, 'Brand A', 'This is a sample product description.');
INSERT INTO Product (name, price, image_url, rate, weight, brand, description)
VALUES ('Sample Product1', 29.99, 'https://rest.binshops.com/c/5-small_default/women.jpg', 3.5, 100, 'Brand B', 'This is a sample product description.');
INSERT INTO Product (name, price, image_url, rate, weight, brand, description)
VALUES ('Sample Product2', 9.99, 'https://rest.binshops.com/c/7-small_default/stationery.jpg', 5.5, 100, 'Brand C', 'This is a sample product description.');
insert into Product (name, price, image_url, rate, weight, brand, description)
VALUES ('Sample Product3', 14.99, 'https://rest.binshops.com/c/9-small_default/art.jpg', 4.0, 100, 'Brand D', 'This is a sample product description.');

INSERT INTO category (name)
VALUES ('Clothes');
insert into category (name)
VALUES ('Men');
insert into category (name)
VALUES ('Women');
INSERT INTO category (name)
VALUES ('Art');
INSERT INTO category (name)
VALUES ('Accessories');

insert into product_category (product_id, category_id)
values (1, 1);
insert into product_category (product_id, category_id)
values (1, 2);
insert into product_category (product_id, category_id)
values (2, 1);
insert into product_category (product_id, category_id)
values (2, 2);
insert into product_category (product_id, category_id)
values (3, 4);
insert into product_category (product_id, category_id)
values (4, 5);

INSERT INTO Customer (name, email, address, phone)
VALUES ('John Doe', 'john.doe@example.com', '123 Main St, City, Country', '555-1234');
INSERT INTO Customer (name, email, address, phone)
VALUES ('Jane Smith', 'jane.smith@example.com', '456 Oak Ave, City, Country', '555-5678');
INSERT INTO Customer (name, email, address, phone)
VALUES ('Alice Johnson', 'alice.johnson@example.com', '789 Pine Rd, City, Country', '555-9012');

INSERT INTO Stock (product_id, quantity)
VALUES (1, 50);
INSERT INTO Stock (product_id, quantity)
VALUES (2, 30);
INSERT INTO Stock (product_id, quantity)
VALUES (3, 20);

INSERT INTO Orders (total_price, customer_id)
VALUES (49.97, 1);
INSERT INTO Orders (total_price, customer_id)
VALUES (29.99, 2);
INSERT INTO Orders (total_price, customer_id)
VALUES (9.99, 3);

INSERT INTO Order_items (order_id, product_id, quantity, price)
VALUES (1, 1, 2, 39.98);
INSERT INTO Order_items (order_id, product_id, quantity, price)
VALUES (1, 3, 1, 9.99);
INSERT INTO Order_items (order_id, product_id, quantity, price)
VALUES (2, 2, 1, 29.99);
INSERT INTO Order_items (order_id, product_id, quantity, price)
VALUES (3, 3, 1, 9.99);

