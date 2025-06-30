export const FormatDate = (dateObj) => {
    //Time
  let date = dateObj?.toDate
    ? dateObj.toDate()
    : new Date(dateObj?.seconds * 1000);
    //Positionne
  return date?.toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric'
  }) || "";
};

export const updateDate = (date) => {
    if (!date) return;
    return "Modifier le " + FormatDate(date)
}