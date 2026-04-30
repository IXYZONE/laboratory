import { type FormEvent, useState } from "react";

type AddMemberFormProps = {
  onAddMember: (name: string) => boolean;
};

export function AddMemberForm({ onAddMember }: AddMemberFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const didAdd = onAddMember(name);

    if (!didAdd) {
      setError("名前が空、または同じ名前のメンバーがいます。");
      return;
    }

    setName("");
    setError(null);
  }

  return (
    <form className="add-member-form" onSubmit={handleSubmit}>
      <label htmlFor="member-name">メンバー追加</label>
      <div>
        <input
          id="member-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="名前を入力"
        />
        <button type="submit">追加</button>
      </div>
      {error ? <p role="alert">{error}</p> : null}
    </form>
  );
}
