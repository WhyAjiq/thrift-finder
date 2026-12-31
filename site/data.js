const CATS=["Tops","Bottoms","Outerwear","Shoes","Bags","Traditional"];
// [title, category, price RM, size, description]
const ITEMS=[
["Levi's denim jacket","Outerwear",45,"M","blue classic vintage jacket"],
["Oversized flannel shirt","Tops",18,"L","red checked cotton shirt"],
["Band graphic t-shirt","Tops",15,"M","black faded rock tee"],
["Corduroy trousers","Bottoms",25,"30","brown straight cut pants"],
["High waist mom jeans","Bottoms",30,"28","light blue denim"],
["Pleated midi skirt","Bottoms",20,"S","green flowy skirt"],
["Nike windbreaker","Outerwear",38,"L","black and white sport jacket"],
["Knit cardigan","Outerwear",22,"M","cream soft sweater"],
["Converse high tops","Shoes",55,"UK7","black canvas sneakers"],
["Leather loafers","Shoes",40,"UK6","brown formal shoes"],
["Canvas tote bag","Bags",10,"One size","cream bag for books and campus"],
["Mini backpack","Bags",28,"One size","black nylon bag"],
["Baju kurung moden","Traditional",35,"M","purple satin for raya"],
["Baju Melayu set","Traditional",40,"L","navy blue for raya and wedding"],
["Batik shirt","Traditional",32,"XL","brown long sleeve formal batik"],
["Striped polo shirt","Tops",16,"S","navy and white cotton"],
["Uniqlo linen shirt","Tops",22,"M","white breathable shirt for hot weather"],
["Cargo utility pants","Bottoms",28,"32","olive green multi-pocket bundle pants"],
["Varsity bomber jacket","Outerwear",42,"L","maroon and cream college style jacket"],
["Vans Old Skool","Shoes",48,"UK8","navy suede skate shoes"],
["Charles & Keith sling bag","Bags",35,"One size","beige crossbody bag lightly used"],
["Kebaya Nyonya","Traditional",38,"S","floral embroidered cream top for kenduri"]
].map(([title,cat,price,size,desc],id)=>({id,title,cat,price,size,desc}));
