const exams = [
  {
    academy: "الدار البيضاء سطات",
    subject: "pdfs/الدار البيضاء سطات.pdf",
  },
  {
    academy: "درعة تافيلالت",
    subject: "pdfs/درعة تافيلالت.pdf",
  },
  {
    academy: "مراكش اسفي",
    subject: "pdfs/مراكش اسفي.pdf",
  },
  {
    academy: "طنجة تطوان الحسيمة",
    subject: "pdfs/طنجة تطوان الحسيمة.pdf",
  },
  {
    academy: "بني ملال خنيفرة",
    subject: "pdfs/بني ملال خنيفرة.pdf",
  },
  {
    academy: "سوس ماسة",
    subject: "pdfs/سوس ماسة.pdf",
  },
  {
    academy: "كلميم واد نون",
    subject: "pdfs/كلميم واد نون.pdf",
  },
];

const rows = document.querySelector("#examRows");

function downloadCell(file, label) {
  return `<a href="${file}" download="${label}.pdf">تحميل</a>`;
}

rows.innerHTML = exams
  .map(
    (exam) => `
      <tr>
        <td class="region-cell">${exam.academy}</td>
        <td>${downloadCell(exam.subject, exam.academy)}</td>
        <td><span class="missing">======</span></td>
      </tr>
    `,
  )
  .join("");
