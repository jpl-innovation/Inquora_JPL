/** A few big words with what they mean beside them, instead of a row of cards. As steps when they are done one after another. */
export function BigWords({ all, steps = false, className = '' }: { all: string[][]; steps?: boolean; className?: string }) {
  const [List, Item, Word, Text] = steps ? (['ol', 'li', 'p', 'p'] as const) : (['dl', 'div', 'dt', 'dd'] as const);
  return (
    <List className={`big-words ${className}`}>
      {all.map(([word, text]) => (
        <Item key={word}>
          <Word className="voice-3 the-word">{word}</Word>
          <Text>{text}</Text>
        </Item>
      ))}
    </List>
  );
}
