import { useState } from "react";

function Contact() {
  const [name, setName] = useState<string>("");
  const [mail, setMail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [nameError, setNameError] = useState<string>("");
  const [mailError, setMailError] = useState<string>("");
  const [messageError, setMessageError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleClear = () => {
    setName("");
    setMail("");
    setMessage("");
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    let hasError = false;

    if (name === "") {
      setNameError("お名前は必須です。");
      hasError = true;
    } else if (name.length > 30) {
      setNameError("お名前は30文字以内で入力してください。");
      hasError = true;
    } else {
      setNameError("");
    }

    if (mail === "") {
      setMailError("メールアドレスは必須です。");
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      setMailError("メールアドレスの形式で入力してください。");
      hasError = true;
    } else {
      setMailError("");
    }

    if (message === "") {
      setMessageError("本文は必須です。");
      hasError = true;
    } else if (message.length > 500) {
      setMessageError("本文は500文字以内で入力してください。");
      hasError = true;
    } else {
      setMessageError("");
    }

    if (hasError) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/contacts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email: mail, message }),
        },
      );

      if (!response.ok) {
        throw new Error(`送信中にエラーが発生しました(${response.status})`);
      }

      alert("送信を完了しました。");
      handleClear();
    } catch (error) {
      console.error(error);
      alert("送信に失敗しました。時間をおいて再度お試しください。");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl py-5 text-lg">
      <div className="my-8 text-xl font-bold">問合わせフォーム</div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-6 flex items-center">
          <label htmlFor="name" className="w-1/4">
            お名前
          </label>
          <div className="w-3/4">
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-4 disabled:opacity-50"
              disabled={isSubmitting}
            />
            {nameError && (
              <p className="mt-1 text-sm text-red-400">{nameError}</p>
            )}
          </div>
        </div>

        <div className="mb-6 flex items-center">
          <label htmlFor="mail" className="w-1/4">
            メールアドレス
          </label>
          <div className="w-3/4">
            <input
              id="mail"
              type="email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-4 disabled:opacity-50"
              disabled={isSubmitting}
            />
            {mailError && (
              <p className="mt-1 text-sm text-red-400">{mailError}</p>
            )}
          </div>
        </div>

        <div className="mb-6 flex items-center">
          <label htmlFor="message" className="w-1/4">
            本文
          </label>
          <div className="w-3/4">
            <textarea
              id="message"
              rows={10}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-4 disabled:opacity-50"
              disabled={isSubmitting}
            />
            {messageError && (
              <p className="mt-1 text-sm text-red-400">{messageError}</p>
            )}
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            type="submit"
            className="rounded-lg bg-gray-800 px-4 py-2 font-bold text-white disabled:opacity-50"
            disabled={isSubmitting}
          >
            送信
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="rounded-lg bg-gray-200 px-4 py-2 font-bold disabled:opacity-50"
            disabled={isSubmitting}
          >
            クリア
          </button>
        </div>
      </form>
    </div>
  );
}

export default Contact;
