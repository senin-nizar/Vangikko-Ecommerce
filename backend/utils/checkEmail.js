const typos = ["gmial.com", "gmai.com", "gmail.co", "gamil.com", "gnail.com", "yaho.com"];

const checkEmail = (email) => {
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email)) return "Enter a valid email";

  const [name, domain] = email.split("@");
  if (typos.includes(domain)) return "Check the spelling after @";
  // name+1@gmail.com reaches the same inbox as name@gmail.com
  if (domain === "gmail.com" && name.includes("+")) return "Remove the + part from your email";
};

export default checkEmail;