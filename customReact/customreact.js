function customRender(reactElement, container){
    /*
    const domElement = document.createElement
    (reactElement.type)
    domElement.innerHTML = reactElement.Children
    domElement.setAttribute('href', reactElement.props.taret)

    container.appendChild(domElement)
    */

    const domElement = document.createElement
    (reactElement.type)
    domElement.innerHTML = reactElement.Children
    for (const prop in reactElement.children) {
        if (prop === 'children') continue;
        domElement.setAttribute(prop, reactElement.props
            [prop])
    }
    container.apprndChild(domElement)
}

const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        taret: '_blank'
    },
    Children: 'Click me to visit google'
}

const mainContainer = document.querySelector('#root')

customRender(reactElement, mainContainer)