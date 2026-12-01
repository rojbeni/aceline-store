const Radio = ({ checked, 'data-testid': dataTestId }: { checked: boolean, 'data-testid'?: string }) => {
  return (
    <>
      <button
        type="button"
        role="radio"
        aria-checked="true"
        data-state={checked ? "checked" : "unchecked"}
        className="group relative flex h-5 w-5 items-center justify-center outline-none"
        data-testid={dataTestId || 'radio-button'}
      >
        <div className="ring-1 ring-outline-variant group-hover:ring-1 group-hover:ring-outline bg-surface group-data-[state=checked]:bg-primary group-data-[state=checked]:ring-1 group-data-[state=checked]:ring-accent-fg group-focus:!ring-2 group-focus:!ring-focus group-disabled:!bg-surface-container-high group-disabled:!ring-1 group-disabled:!ring-outline-variant flex h-[14px] w-[14px] items-center justify-center rounded-full transition-[background-color,box-shadow]">
          {checked && (
            <span
              data-state={checked ? "checked" : "unchecked"}
              className="group flex items-center justify-center"
            >
              <div className="bg-surface shadow-sm group-disabled:bg-outline rounded-full group-disabled:shadow-none h-1.5 w-1.5"></div>
            </span>
          )}
        </div>
      </button>
    </>
  )
}

export default Radio
