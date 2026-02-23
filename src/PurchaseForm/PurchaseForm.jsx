import { useState } from "react";
import { BiLeftArrowAlt } from "react-icons/bi";
import { Link, useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";

export default function PurchaseForm() {
  // ! States / Etats
  const [showOtherMethod, setShowOtherMethod] = useState(false);
  const [showDetailSheet, setShowDetailSheet] = useState(false);
  const [DataSheet, setDataSheet] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    city: "",
    neighbor: "",
    payment: "",
    prodName: "",
    prodprice: 0,
    prodQuantity: 0,
  });
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    city: "",
    neighbor: "",
    payment: "",
  });
  const navigate = useNavigate();

  const location = useLocation();
  const name = location.state?.name;
  const price = location.state?.price;
  const quantity = location.state?.quantity;

  // ! Comportements / Fonctions
  //  ? Fonction pour la mise a jour des modes de paiement par default du formulaire
  const updateFormPayment = (val) => {
    setFormData({
      ...formData,
      payment: val,
    });
    setShowOtherMethod(false);
  };
  //  ? Fonction pour la soummission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();

    setShowDetailSheet(true); // Si c'est remplie normalement
    setDataSheet({
      ...DataSheet,
      ...formData,
      prodName: name,
      prodprice: price,
      prodQuantity: quantity,
    }); // Mise a jour de DataSheet

    console.log("Formulaire soumit: ", e);
  };
  // ? Fonction pour le message de validation de commande
  const Validate = () => {
    Swal.fire({
      position: "center",
      title: "Confirmer !",
      text: "Commande valider avec success. Merci de nous faire confiance.",
      icon: "success",
      showConfirmButton: false,
      timer: 2000,
    });
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setTimeout(() => {
      navigate("/Sale");
    }, 2000);
  };
  // ! Rendu / Affichage
  return (
    <section className="bg-app-bg text-app-text py-2 px-4 transition-colors duration-500">
      <div className="max-w-2xl mx-auto bg-app-card rounded-3xl shadow-2xl p-8 border border-app-border relative z-60">
        {/* # HEADER DU FORMULAIRE */}
        <div className="text-center mb-3">
          <h2 className="text-4xl font-bold bg-linear-to-r from-app-accent to-pink-500 bg-clip-text text-transparent mb-2">
            Finaliser Votre commande
          </h2>
          <p className="opacity-70 italic text-lg">
            Veuillez remplir ce formulaire pour continuer votre achat. <br />{" "}
            <span className="text-xs">( Integralement )</span>
          </p>
        </div>
        {/* # HEADER DU FORMULAIRE */}
        <form onSubmit={(e) => handleSubmit(e)} className="space-y-3">
          {/* # Section identite */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2 ml-1">
                Votre Nom
              </label>
              <input
                type="text"
                placeholder="Ex: MANGWA"
                value={formData.firstName}
                onChange={(val) =>
                  setFormData({
                    ...formData,
                    firstName: val.target.value,
                  })
                }
                className="w-full p-4 rounded-2xl bg-app-input border border-app-border focus:ring-2 focus:ring-app-accent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 ml-1">
                Votre Prenom
              </label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(val) =>
                  setFormData({
                    ...formData,
                    lastName: val.target.value,
                  })
                }
                placeholder="Ex: Boris"
                className="w-full p-4 rounded-2xl bg-app-input border border-app-border focus:ring-2 focus:ring-app-accent outline-none transition-all"
              />
            </div>
          </div>
          {/* # Section identite */}
          {/* # Section Contact */}
          <div>
            <label className="block text-sm font-semibold mb-2 ml-1">
              Votre Email
            </label>
            <input
              type="text"
              value={formData.email}
              onChange={(val) =>
                setFormData({
                  ...formData,
                  email: val.target.value,
                })
              }
              placeholder="exemple@email.com"
              className="w-full p-4 rounded-2xl bg-app-input border border-app-border focus:ring-2 focus:ring-app-accent outline-none transition-all"
            />
          </div>
          {/* # Section Contact */}
          {/* # Section Adresse */}
          <div className="space-y-4 bg-black/5 dark:bg-white/5 p-6 rounded-2xl">
            <h3 className="font-bold text-app-accent uppercase tracking-wider text-xs">
              Adresse de livraison
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Pays"
                value={formData.country}
                onChange={(val) =>
                  setFormData({
                    ...formData,
                    country: val.target.value,
                  })
                }
                className="p-3 rounded-xl bg-app-input border border-app-border outline-none focus:ring-1 focus:ring-app-accent"
              />
              <input
                type="text"
                placeholder="Ville"
                value={formData.city}
                onChange={(val) =>
                  setFormData({
                    ...formData,
                    city: val.target.value,
                  })
                }
                className="p-3 rounded-xl bg-app-input border border-app-border outline-none focus:ring-1 focus:ring-app-accent"
              />
              <input
                type="text"
                placeholder="Quartier"
                value={formData.neighbor}
                onChange={(val) =>
                  setFormData({
                    ...formData,
                    neighbor: val.target.value,
                  })
                }
                className="p-3 rounded-xl bg-app-input border border-app-border outline-none focus:ring-1 focus:ring-app-accent"
              />
            </div>
          </div>
          {/* # Section Adresse */}
          {/* # Section paiement */}
          <div className="pt-4">
            <label className="block text-sm font-semibold mb-4 text-center">
              Méthode de paiement
            </label>
            <div className="flex flex-wrap justify-center gap-6">
              <label className="cursor-pointer group flex flex-col items-center">
                <input
                  type="radio"
                  name="pay"
                  value={formData.payment}
                  onChange={() => updateFormPayment("MTN MoMo")}
                  className="hidden peer"
                />
                <div
                  className="w-20 h-20 rounded-2xl bg-app-inputborder-2 border-transparent peer-checked:border-app-accent
                            peer-checked:bg-app-accent/10 flex items-center justify-center transition-all shadow-sm"
                >
                  <span className="text-xs font-bold">MTN</span>
                </div>
                <span className="text-[10px] mt-2 group-hover:text-app-accent transition-colors">
                  MoMo
                </span>
              </label>
              <label className="cursor-pointer group flex flex-col items-center">
                <input
                  type="radio"
                  name="pay"
                  value={formData.payment}
                  onChange={() => updateFormPayment("Orange Money")}
                  className="hidden peer"
                />
                <div
                  className="w-20 h-20 rounded-2xl bg-app-inputborder-2 border-transparent peer-checked:border-app-accent
                            peer-checked:bg-app-accent/10 flex items-center justify-center transition-all shadow-sm"
                >
                  <span className="text-xs font-bold">Orange</span>
                </div>
                <span className="text-[10px] mt-2 group-hover:text-app-accent transition-colors">
                  Money
                </span>
              </label>
              <label className="cursor-pointer group flex flex-col items-center">
                <input
                  type="radio"
                  name="pay"
                  onChange={() => setShowOtherMethod(true)}
                  className="hidden peer"
                />
                <div
                  className="w-20 h-20 rounded-2xl bg-app-inputborder-2 border-transparent peer-checked:border-app-accent
                            peer-checked:bg-app-accent/10 flex items-center justify-center transition-all shadow-sm"
                >
                  <span className="text-xs font-bold">Méthodes</span>
                </div>
                <span className="text-[10px] mt-2 group-hover:text-app-accent transition-colors">
                  Autres
                </span>
              </label>
            </div>
          </div>
          {/* # Section paiement */}
          {/* # Other Method */}
          {showOtherMethod && (
            <input
              type="text"
              value={formData.payment}
              onChange={(val) =>
                setFormData({
                  ...formData,
                  payment: val.target.value,
                })
              }
              placeholder="Autre Méthode (Ex: Cash)"
              className="w-full p-4 rounded-2xl bg-app-input border border-app-border focus:ring-2 focus:ring-app-accent outline-none transition-all"
            />
          )}
          {/* # Other Method */}
          {/* # Section Validation */}
          <div className="pt-8">
            <button
              disabled={
                Object.keys(formData).filter(
                  (key) => formData[key].trim() === "",
                ).length > 0
              }
              className={`disabled:opacity-50 w-full bg-app-accent hover:bg-app-accent-hover text-white font-bold py-5 rounded-2xl shadow-lg transform hover:scale-[1.02] transition-all duration-300 uppercase tracking-widest`}
            >
              Commander mes délices
            </button>
          </div>
        </form>
        {showDetailSheet && (
          <div className="absolute flex flex-col md:gap-5 gap-10 items-center top-0 left-0 w-full h-full bg-app-bg-form rounded-3xl z-10">
            <h1 className="font-black w-full text-center text-4xl bg-linear-to-r from-app-accent to-pink-500 bg-clip-text text-transparent border-b py-5 border-b-app-accent pb-3">
              Fiche de Détails
            </h1>
            <div className="h-[70%] gap-5 flex flex-col items-center w-full">
              <div className="w-[90%] flex flex-col md:gap-0 gap-5 p-3 rounded-b-3xl rounded-bl-3xl shadow-xs shadow-app-text">
                <h1 className="text-2xl md:text-xl text-app-accent font-bold">
                  Identitée
                </h1>
                <div className="flex flex-col gap-2">
                  <p>
                    Nom:{" "}
                    <span className="font-bold">{DataSheet.firstName}</span>
                  </p>
                  <p>
                    Prenom:{" "}
                    <span className="font-bold">{DataSheet.lastName}</span>
                  </p>
                  <p>
                    Email: <span className="font-bold">{DataSheet.email}</span>
                  </p>
                </div>
              </div>
              <div className="w-[90%] flex flex-col md:gap-0 gap-5 p-3 rounded-b-3xl rounded-bl-3xl shadow-xs shadow-app-text">
                <h1 className="text-2xl md:text-xl text-app-accent font-bold">
                  Adresse de livraison
                </h1>
                <div className="flex flex-col gap-2">
                  <p>
                    Pays: <span className="font-bold">{DataSheet.country}</span>
                  </p>
                  <p>
                    Ville: <span className="font-bold">{DataSheet.city}</span>
                  </p>
                  <p>
                    Quartier:{" "}
                    <span className="font-bold">{DataSheet.neighbor}</span>
                  </p>
                </div>
              </div>
              <div className="w-[90%] flex flex-col md:gap-0 gap-5 p-3 rounded-b-3xl rounded-bl-3xl shadow-xs shadow-app-text">
                <h1 className="text-2xl md:text-xl text-app-accent font-bold">
                  Méthode de paiement
                </h1>
                <div className="flex flex-col gap-2">
                  <p>
                    Paiement par :{" "}
                    <span className="font-bold">{DataSheet.payment}</span>
                  </p>
                </div>
              </div>
              <div className="w-[90%] flex flex-col md:gap-0 gap-5 p-3 rounded-b-3xl rounded-bl-3xl shadow-xs shadow-app-text">
                <h1 className="text-2xl md:text-xl text-app-accent font-bold">
                  Produit
                </h1>
                <div className="flex flex-col gap-2">
                  <p>
                    Nom du produit :{" "}
                    <span className="font-bold">
                      Elixire lacté à la {DataSheet.prodName}
                    </span>
                  </p>
                  <p>
                    Quantité :{" "}
                    <span className="font-bold">
                      {" "}
                      {DataSheet.prodQuantity} Pot de 0,33L
                    </span>
                  </p>
                  <p>
                    Prix :{" "}
                    <span className="font-bold">
                      {" "}
                      {DataSheet.prodprice * DataSheet.prodQuantity + " Fcfa"}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full flex gap-7 p-8">
              <button
                onClick={() => setShowDetailSheet(false)}
                className="w-full bg-white/30 hover:bg-white text-black font-bold py-5 rounded-2xl shadow-lg transform hover:scale-[1.02] transition-all duration-300 uppercase tracking-widest"
              >
                Annuler
              </button>
              <button
                onClick={Validate}
                className="w-full bg-app-accent hover:bg-app-accent-hover text-white font-bold py-5 rounded-2xl shadow-lg transform hover:scale-[1.02] transition-all duration-300 uppercase tracking-widest"
              >
                Commander
              </button>
            </div>
          </div>
        )}
        <Link to="/Sale">
          <BiLeftArrowAlt className="absolute top-5 left-5 text-3xl text-app-text" />
        </Link>
      </div>
    </section>
  );
}
