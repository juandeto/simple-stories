import './StorieTrigger.css';

function StorieTrigger({
  onClick,
  srcImg,
  wasViewed = false,
}: {
  onClick: () => void;
  srcImg?: string;
  wasViewed?: boolean;
}) {
  return (
    <button
      type="button"
      className={'storie-trigger ' + (wasViewed ? 'was-viewed' : '')}
      onClick={onClick}
      style={wasViewed ? { background: 'none' } : undefined}
    >
      {srcImg ? (
        <img src={srcImg} alt="Storie preview" />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            position: 'relative',
            zIndex: 1,
          }}
        />
      )}
    </button>
  );
}

export default StorieTrigger;
