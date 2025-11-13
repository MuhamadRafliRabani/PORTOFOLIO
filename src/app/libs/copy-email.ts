export const handelCopyEmail = async () => {
  await navigator.clipboard.writeText("muhamadraflirabani@gmail.com");
  alert("Email has been copied to your clipboard.");
};
