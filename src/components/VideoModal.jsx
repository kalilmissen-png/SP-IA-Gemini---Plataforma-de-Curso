import Modal from './Modal'

export default function VideoModal({ isOpen, onClose, videoPath, title }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="w-full bg-bg-terminal rounded-lg overflow-hidden">
        <video
          controls
          autoPlay
          className="w-full aspect-video"
          src={videoPath}
        />
      </div>
      {title && (
        <p className="text-text-secondary text-sm mt-4 text-center">{title}</p>
      )}
    </Modal>
  )
}
