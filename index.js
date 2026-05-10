const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3300;

const cinemaData = [
	{
		id: 1,
		city: "Toulouse",
		name: "Pathé Wilson",
		img: "https://images.ladepeche.fr/api/v1/images/view/5e6c5d4a3e4546030e7020b3/large/image.jpg?v=1",
		lienSite: "https://www.pathe.com/cinemas/pathe-wilson",
	},
	{
		id: 2,
		city: "Bordeaux",
		name: "UGC Ciné Cité Bordeaux",
		img: "https://static.actu.fr/uploads/2021/06/cinema-ugc.jpg",
		lienSite: "https://www.ugc.fr/cinema.html?id=1",
	},
	{
		id: 3,
		city: "Nogent-sur-Marne",
		name: "Royal Palace",
		img: "https://p.monumentum.fr/galerie/maxi/00611/611238-.jpg",
		lienSite: "https://www.royalpalacenogent.fr/#home",
	},
	{
		id: 4,
		city: "Talence",
		name: "UGC Talence",
		img: "https://www.citizenkid.com/uploads/medias/f5/88/f588b4ead0478cd06799ee377a6a459349deae0c.jpeg",
		lienSite: "https://www.ugc.fr/cinema.html?id=42",
	},
	{
		id: 5,
		city: "Paris",
		name: "UGC Ciné Cité Les Halles",
		img: "https://img.lemde.fr/2025/06/14/0/0/5397/3602/1668/0/75/0/a07f34f_upload-1-dmecvdpts5jg-080-hl-smouchmouche-2344250.jpg",
		lienSite: "https://www.ugc.fr/cinema.html?id=10",
	},
	{
		id: 6,
		city: "Montreuil",
		name: "Le Méliès",
		img: "https://fr.web.img5.acsta.net/img/bd/71/bd71a77f111c3b94352c5e6b2b0ffeb1.jpg",
		lienSite: "https://www.ville-montreuil-sur-mer.fr/cinema/",
	},
];

app.use(
	cors({
		origin: process.env.CLIENT_URL, // Ici, il va lire ton "*"
	}),
);
app.get("/", (req, res) => {
	res.json({ cinemaData });
});

app.listen(port, () => {
	console.log(`Server is running on port ${port}`);
});
