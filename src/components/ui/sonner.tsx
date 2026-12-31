import { Toaster as Sonner, type ToasterProps } from 'sonner'

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            'bg-[#fbf7f0] text-[#221b15] border-[#cbb89b] shadow-lg font-sans',
          description: 'text-[#5c4e41]',
          actionButton: 'bg-[#4a5e3b] text-[#f7f1e7]',
          cancelButton: 'bg-[#eae0cf] text-[#221b15]',
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
