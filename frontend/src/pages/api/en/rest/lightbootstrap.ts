import type { NextApiRequest, NextApiResponse } from "next";

const DATA = {
    "menuItems": [
        {
            "id": "3",
            "slug": "clothes",
            "type": "category",
            "label": "Clothes",
            "url": "https://rest.binshops.com/en/3-clothes",
            "children": [
                {
                    "id": "4",
                    "slug": "men",
                    "type": "category",
                    "label": "Men",
                    "url": "https://rest.binshops.com/en/4-men",
                    "children": [],
                    "image_urls": [],
                    "page_identifier": "category-4",
                    "current": false,
                    "depth": 2
                },
                {
                    "id": "5",
                    "slug": "women",
                    "type": "category",
                    "label": "Women",
                    "url": "https://rest.binshops.com/en/5-women",
                    "children": [],
                    "image_urls": [],
                    "page_identifier": "category-5",
                    "current": false,
                    "depth": 2
                }
            ],
            "image_urls": [],
            "page_identifier": "category-3",
            "current": false,
            "depth": 1,
            "image": {
                "src": "https://rest.binshops.com/3-large_default/clothes.jpg"
            }
        },
        {
            "id": "6",
            "slug": "accessories",
            "type": "category",
            "label": "Accessories",
            "url": "https://rest.binshops.com/en/6-accessories",
            "children": [
                {
                    "id": "7",
                    "slug": "stationery",
                    "type": "category",
                    "label": "Stationery",
                    "url": "https://rest.binshops.com/en/7-stationery",
                    "children": [],
                    "image_urls": [],
                    "page_identifier": "category-7",
                    "current": false,
                    "depth": 2
                },
                {
                    "id": "8",
                    "slug": "home-accessories",
                    "type": "category",
                    "label": "Home Accessories",
                    "url": "https://rest.binshops.com/en/8-home-accessories",
                    "children": [],
                    "image_urls": [],
                    "page_identifier": "category-8",
                    "current": false,
                    "depth": 2
                }
            ],
            "image_urls": [],
            "page_identifier": "category-6",
            "current": false,
            "depth": 1,
            "image": {
                "src": "https://rest.binshops.com/6-large_default/accessories.jpg"
            }
        },
        {
            "id": "9",
            "slug": "art",
            "type": "category",
            "label": "Art",
            "url": "https://rest.binshops.com/en/9-art",
            "children": [],
            "image_urls": [],
            "page_identifier": "category-9",
            "current": false,
            "depth": 1,
            "image": {
                "src": "https://rest.binshops.com/9-large_default/art.jpg"
            }
        }
    ],
    "currencies": {
        "currencies": [
            {
                "iso_code": "EUR",
                "numeric_iso_code": "978",
                "precision": "2",
                "conversion_rate": "0.960750",
                "unofficial": "0",
                "modified": "0",
                "name": "Euro",
                "symbol": "€",
                "pattern": {
                    "1": "",
                    "2": "",
                    "3": ""
                },
                "id": 2,
                "sign": "€",
                "url": "https://rest.binshops.com/en/rest/lightbootstrap?menu_with_images=single&SubmitCurrency=1&id_currency=2",
                "current": false
            },
            {
                "iso_code": "USD",
                "numeric_iso_code": "840",
                "precision": "2",
                "conversion_rate": "1.000000",
                "unofficial": "0",
                "modified": "0",
                "name": "US Dollar",
                "symbol": "$",
                "pattern": {
                    "1": "",
                    "2": "",
                    "3": ""
                },
                "id": 1,
                "sign": "$",
                "url": "https://rest.binshops.com/en/rest/lightbootstrap?menu_with_images=single&SubmitCurrency=1&id_currency=1",
                "current": true
            }
        ],
        "current_currency": {
            "iso_code": "USD",
            "numeric_iso_code": "840",
            "precision": "2",
            "conversion_rate": "1.000000",
            "unofficial": "0",
            "modified": "0",
            "name": "US Dollar",
            "symbol": "$",
            "pattern": {
                "1": "",
                "2": "",
                "3": ""
            },
            "id": 1,
            "sign": "$",
            "url": "https://rest.binshops.com/en/rest/lightbootstrap?menu_with_images=single&SubmitCurrency=1&id_currency=1",
            "current": true
        }
    },
    "languages": {
        "languages": [
            {
                "id_lang": "1",
                "name": "English (English)",
                "active": "1",
                "iso_code": "en",
                "language_code": "en-us",
                "locale": "en-US",
                "date_format_lite": "m/d/Y",
                "date_format_full": "m/d/Y H:i:s",
                "is_rtl": "0",
                "id_shop": "1",
                "shops": {
                    "1": true
                },
                "name_simple": "English"
            },
            {
                "id_lang": "2",
                "name": "Français (French)",
                "active": "1",
                "iso_code": "fr",
                "language_code": "fr-fr",
                "locale": "fr-FR",
                "date_format_lite": "d/m/Y",
                "date_format_full": "d/m/Y H:i:s",
                "is_rtl": "0",
                "id_shop": "1",
                "shops": {
                    "1": true
                },
                "name_simple": "Français"
            }
        ],
        "current_language": {
            "id_lang": 1,
            "name": "English (English)",
            "name_simple": "English",
            "iso_code": "en"
        }
    },
    "logo_url": "https://rest.binshops.com/img/logo.png"
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({ code: 200, success: true, psdata: DATA });

}